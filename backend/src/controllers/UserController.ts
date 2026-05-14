
import { Request, Response } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { User, userByIdSchema, userSchema } from "../models/user";
import AppDataSource from "../config/db";
import logger from "../logger";


interface UserResponse {
  id_user: number;
  email: string;
  tokekn?: string;
}

interface ErrorResponse {
  message: string;
}

interface TokenResponse {
  message: string;
  token: string;
}

interface PaginatedUsersResponse {
  data: Omit<UserResponse, "password">[]; // Liste des utilisateurs sans mot de passe
  total: number;                          // Nombre total d'utilisateurs
  page: number;                           // Page actuelle
  totalPages: number;                     // Nombre total de pages
}



/**
 * @openapi
 * /users:
 *   post:
 *     summary: Créer un utilisateur
 *     tags:
 *       - Users
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *               password:
 *                 type: string
 *                 minLength: 6
 *             required:
 *               - email
 *               - password
 *     responses:
 *       201:
 *         description: Utilisateur créé
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id_user:
 *                   type: integer
 *                 email:
 *                   type: string
 *       400:
 *         description: Données invalides ou email déjà utilisé
 *       500:
 *         description: Erreur serveur
 */
export const createUser = async (req: Request, res: Response<UserResponse | ErrorResponse>): Promise<void> => {
  const parseResult = userSchema.safeParse(req.body)
  if (!parseResult.success) {
    res.status(400).json({ message: "Invalid request data" });
    return;
  }
  try {
    const userRepo = AppDataSource.getRepository(User);
    const { email, password } = parseResult.data;
    // Vérifier si l'email existe déjà
    const existingUser = await userRepo.findOne({ where: { email } });
    if (existingUser) {
      res.status(400).json({ message: "Email déjà utilisé" });
      return;
    }
    // Hachage du mot de passe
    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = userRepo.create({ email, password: hashedPassword });
    await userRepo.save(newUser);

    res.status(201).json({ id_user: newUser.id_user, email: newUser.email });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur lors de la création" });
  }
};



/**
 * @openapi
 * /users:
 *   get:
 *     summary: Récupérer la liste des utilisateurs avec pagination
 *     tags:
 *       - Users
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Numéro de la page (par défaut 1)
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *         description: Nombre d'éléments par page (par défaut 10)
 *     responses:
 *       200:
 *         description: Liste paginée des utilisateurs
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       id_user:
 *                         type: integer
 *                       email:
 *                         type: string
 *                 total:
 *                   type: integer
 *                   description: Nombre total d'utilisateurs
 *                 page:
 *                   type: integer
 *                   description: Page actuelle
 *                 totalPages:
 *                   type: integer
 *                   description: Nombre total de pages
 *       500:
 *         description: Erreur lors de la récupération
 */

export const getUsers = async (
  req: Request,
  res: Response<PaginatedUsersResponse | ErrorResponse>
): Promise<void> => {
  try {
    const userRepo = AppDataSource.getRepository(User);

    // Récupérer les paramètres de pagination (page et limit)
    const page = parseInt(req.query.page as string) || 1; // page par défaut = 1
    const limit = parseInt(req.query.limit as string) || 10; // limit par défaut = 10
    const skip = (page - 1) * limit;

    // Récupérer les utilisateurs avec pagination
    const [users, total] = await userRepo.findAndCount({
      skip,
      take: limit,
    });

    // Masquer les mots de passe
    const sanitizedUsers = users.map(({ password, ...rest }) => rest);

    // Réponse avec infos de pagination
    res.json({
      data: sanitizedUsers,
      total,
      page,
      totalPages: Math.ceil(total / limit),
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur lors de la récupération" });
  }
};



/**
 * @openapi
 * /users/{id_user}:
 *   get:
 *     summary: Récupérer un utilisateur par son ID
 *     tags:
 *       - Users
 *     parameters:
 *       - in: path
 *         name: id_user
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID unique de l'utilisateur
 *     responses:
 *       200:
 *         description: Utilisateur trouvé
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id_user:
 *                   type: integer
 *                 email:
 *                   type: string
 *       400:
 *         description: Données invalides (paramètre incorrect)
 *       404:
 *         description: Utilisateur non trouvé
 *       500:
 *         description: Erreur serveur
 */

export const getUserById = async (req: Request, res: Response<UserResponse | ErrorResponse>): Promise<void> => {
  const parseParam = userByIdSchema.safeParse(req.params);
  logger.info("Requête reçue dans getUserById", { params: req.params });
  if (!parseParam.success) {
    res.status(400).json({ message: "Invalid request data" });
    return;
  }
  const { id_user } = parseParam.data!;
  try {
    const userRepo = AppDataSource.getRepository(User);
    const user = await userRepo.findOne({ where: { id_user: Number(id_user) } });

    if (!user) {
      res.status(404).json({ message: "Utilisateur non trouvé" });
    } else {
      const { password, ...rest } = user;
      res.json(rest);
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur lors de la récupération" });
  }
};


/**
 * @openapi
 * /users/{id_user}:
 *   put:
 *     summary: Mettre à jour un utilisateur par son ID
 *     tags:
 *       - Users
 *     parameters:
 *       - in: path
 *         name: id_user
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID unique de l'utilisateur
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *               password:
 *                 type: string
 *                 minLength: 6
 *             required:
 *               - email
 *               - password
 *     responses:
 *       200:
 *         description: Utilisateur mis à jour avec succès
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id_user:
 *                   type: integer
 *                 email:
 *                   type: string
 *       400:
 *         description: Données invalides (body ou paramètre incorrect)
 *       404:
 *         description: Utilisateur non trouvé
 *       500:
 *         description: Erreur serveur
 */

export const updateUser = async (req: Request, res: Response<UserResponse | ErrorResponse>): Promise<void> => {

  const parseBody = userSchema.safeParse(req.body);
  const parseParam = userByIdSchema.safeParse(req.params);
  if (!parseBody.success || !parseParam.success) {
    res.status(400).json({ message: "Invalid request data" });
    return;
  }
  const { id_user } = parseParam.data!;
  const { email, password } = parseBody.data!;
  try {
    const userRepo = AppDataSource.getRepository(User);
    const user = await userRepo.findOne({ where: { id_user: Number(id_user) } });

    if (!user) {
      res.status(404).json({ message: "Utilisateur non trouvé" });
      return;
    }

    user.email = email;
    user.password = await bcrypt.hash(password, 10);
    await userRepo.save(user);

    res.json({ id_user: user.id_user, email: user.email });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur lors de la mise à jour" });
  }
};


/**
 * @openapi
 * /users/{id_user}:
 *   delete:
 *     summary: Supprimer un utilisateur par son ID
 *     tags:
 *       - Users
 *     parameters:
 *       - in: path
 *         name: id_user
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID unique de l'utilisateur à supprimer
 *     responses:
 *       200:
 *         description: Utilisateur supprimé avec succès
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Utilisateur supprimé"
 *       400:
 *         description: Données invalides (paramètre incorrect)
 *       404:
 *         description: Utilisateur non trouvé
 *       500:
 *         description: Erreur serveur
 */
export const deleteUser = async (req: Request, res: Response<UserResponse | ErrorResponse>): Promise<void> => {
  const parseParam = userByIdSchema.safeParse(req.params);
  if (!parseParam.success) {
    res.status(400).json({ message: "Invalid request data" });
    return;
  }
  const { id_user } = parseParam.data!;
  try {
    const userRepo = AppDataSource.getRepository(User);
    const user = await userRepo.findOne({ where: { id_user: Number(id_user) } });

    if (!user) {
      res.status(404).json({ message: "Utilisateur non trouvé" });
      return;
    }

    await userRepo.remove(user);
    res.json({ message: "Utilisateur supprimé" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur lors de la suppression" });
  }
};


/**
 * @openapi
 * /login:
 *   post:
 *     summary: Authentifier un utilisateur et générer un token JWT
 *     tags:
 *       - Auth
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *               password:
 *                 type: string
 *                 minLength: 6
 *             required:
 *               - email
 *               - password
 *     responses:
 *       200:
 *         description: Connexion réussie, token JWT généré
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Connexion réussie"
 *                 token:
 *                   type: string
 *                   example: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
 *       401:
 *         description: Mot de passe incorrect
 *       404:
 *         description: Utilisateur non trouvé
 *       500:
 *         description: Erreur serveur
 */
export const login = async (req: Request, res: Response<UserResponse | TokenResponse | ErrorResponse>): Promise<void> => {
  const { email, password } = req.body;
  try {
    const userRepo = AppDataSource.getRepository(User);
    const user = await userRepo.findOne({ where: { email } });

    if (!user) {
      res.status(404).json({ message: "Utilisateur non trouvé" });
      return;
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      res.status(401).json({ message: "Mot de passe incorrect" });
      return;
    }

    const token = jwt.sign(
      { id_user: user.id_user, email: user.email },
      process.env.JWT_SECRET || "secretKey",
      { expiresIn: "1h" }
    );

    res.json({ message: "Connexion réussie", token });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur lors de la connexion" });
  }
};