const User = require('../models/user.model');
const bcrypt = require('bcrypt');

exports.getAllUsers = async (req, res) => {
    try {
        const users = await User.find({}, '-password'); // Exclude password field
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getUserById = async (req, res) => {
    try{
        const user = await User.findById(req.params.id, '-password'); // Exclude password field
        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

exports.updateUser = async (req, res) => {
    try {
        const {req_username, req_email, req_password} = req.body;
        const hashedPassword = await bcrypt.hash(req_password, 10);
        const user = await User.findByIdAndUpdate(req.params.id, {
            username: req_username,
            email: req_email,
            password: hashedPassword
        }, { new: true, fields: '-password' })

        res.status(200).json({
            messege: "User updated successfully",
            user
        });
    }catch (error) {
        res.status(500).json({ message: error.message });
    }
}

exports.updateUserRole = async (req, res) => {
    try {
        const { role } = req.body;
        const idUser = req.params.id;

        const user = await User.findByIdAndUpdate(idUser, { role: role }, { new: true, fields: '-password' });
        res.status(200).json({
            message: "User role updated successfully",
            user
        });
    }catch (error) {
        res.status(500).json({ message: error.message });
    }
}

exports.deleteUser = async (req, res) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id);
        res.status(200).json({
            message: "User deleted successfully", 
            user
        });
    }catch (error) {
        res.status(500).json({ message: error.message });
    }
}

const userController = {
    getAllUsers: exports.getAllUsers,
    getUserById: exports.getUserById,
    updateUser: exports.updateUser,
    updateUserRole: exports.updateUserRole,
    deleteUser: exports.deleteUser
}

module.exports = userController;