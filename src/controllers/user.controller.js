const prisma = require("../prisma");

exports.create = async (req, res) => {
    try {
        const { name, email } = req.body;

        const user = await prisma.user.create({
            data: {
                name,
                email
            }
        });

        res.status(201).json(user);

    } catch (error) {

        if (error.code === "P2002") {
            return res.status(409).json({
                message: "Email already exists."
            });
        }

        console.error(error);

        res.status(500).json({
            message: "Something went wrong."
        });
    }
};

exports.findAll = async (req, res) => {
    const users = await prisma.user.findMany();

    res.json(users);
};

exports.findOne = async (req, res) => {

    const id = Number(req.params.id);

    const user = await prisma.user.findUnique({
        where: { id }
    });

    if (!user) {
        return res.status(404).json({
            message: "User does not exist."
        });
    }

    res.json(user);
};

exports.update = async (req, res) => {
    const id = Number(req.params.id);
    const { name, email } = req.body;

    try {
        const user = await prisma.user.update({
            where: { id },
            data: {
                name,
                email,
            },
        });

        res.json({
            message: "User updated successfully.",
            user,
        });

    } catch (error) {

        if (error.code === "P2025") {
            return res.status(404).json({
                message: "User does not exist.",
            });
        }

        if (error.code === "P2002") {
            return res.status(409).json({
                message: "Email already exists.",
            });
        }

        console.error(error);

        res.status(500).json({
            message: "Something went wrong.",
        });
    }
};
exports.remove = async (req, res) => {
    const id = Number(req.params.id);

    try {
        await prisma.user.delete({
            where: { id },
        });

        res.json({
            message: "User deleted successfully.",
        });

    } catch (error) {

        if (error.code === "P2025") {
            return res.status(404).json({
                message: "User does not exist.",
            });
        }

        console.error(error);

        res.status(500).json({
            message: "Something went wrong.",
        });
    }
};