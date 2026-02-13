const User = require('../models/user.model');
const bcrypt = require('bcrypt');

// Récupérer tous les users
const getAllUsers = async (req, res) => {
    try {
        const users = await User.find({}).select('-password'); 
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Récupérer un user par ID
const getUserById = async (req, res) => {
    try {
        const user = await User.findById(req.params.id).select('-password');
        
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        
        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Créer un user
const createUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({ message: 'All fields are required' });
        }

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: 'Email already exists' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const usersCount = await User.countDocuments();
        const role = usersCount === 0 ? 'admin' : 'user';

        const newUser = new User({
            name,
            email,
            password: hashedPassword,
            role
        });

        await newUser.save();

        res.status(201).json({
            message: 'User created successfully',
            user: {
                id: newUser._id,
                name: newUser.name,
                email: newUser.email,
                role: newUser.role
            }
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Modifier un user
const updateUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        
        const updateData = {};
        
        if (name) updateData.name = name;
        if (email) updateData.email = email;
        if (password) {
            updateData.password = await bcrypt.hash(password, 10);
        }
        
        updateData.updatedAt = Date.now();
        
        const user = await User.findByIdAndUpdate(
            req.params.id, 
            updateData,
            { new: true }
        ).select('-password');

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.status(200).json({
            message: 'User updated successfully',
            user
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Modifier le rôle d'un user
const updateUserRole = async (req, res) => {
    try {
        const { role } = req.body;
        
        const validRoles = ['user', 'admin', 'moderator'];
        if (!role || !validRoles.includes(role)) {
            return res.status(400).json({ 
                message: 'Invalid role. Must be: user, admin, or moderator' 
            });
        }
        
        const user = await User.findByIdAndUpdate(
            req.params.id, 
            { role: role, updatedAt: Date.now() }, 
            { new: true }
        ).select('-password');
        
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        
        res.status(200).json({
            message: 'User role updated successfully',
            user
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Supprimer un user
const deleteUser = async (req, res) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id);
        
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        
        res.status(200).json({
            message: 'User deleted successfully',
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getAllUsers,
    getUserById,
    createUser,
    updateUser,
    updateUserRole,
    deleteUser
};