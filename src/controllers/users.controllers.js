import { User } from "../models/user.model.js";

export const getAllUsers = async (req, res) => {
    const users = await User.findAll();
    res.send(users);
};

export const getOneUser = async (req, res) => {
    const { id } = req.params;
    const user = await User.findByPk(id);
    res.send(user);
};

export const createUser = async (req, res) => {
    const { first_name, last_name, email, password, birthday } = req.body;
    const user = await User.create({ first_name, last_name, email, password, birthday });
    res.send(user);
};

export const updateUser = async (req, res) => {
    const { id } = req.params;
    const { first_name, last_name, email, password, birthday } = req.body;
    const newUser = await User.update({ first_name, last_name, email, password, birthday }, { where: { id }, returning: true });
    res.send( { message: `User with id ${id} updated`, user: newUser[1][0] });
};

export const deleteUser = async (req, res) => {
    const { id } = req.params;
    await User.destroy({ where: { id } });
    res.send(`User with id ${id} deleted`);
};