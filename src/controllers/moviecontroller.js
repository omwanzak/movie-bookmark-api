const prisma = require("../prisma");

// Create Movie
exports.createMovie = async (req, res) => {
    try {
        const { title, genre, year, description } = req.body;

        const movie = await prisma.movie.create({
            data: {
                title,
                genre,
                year,
                description
            }
        });

        res.status(201).json(movie);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Get All Movies
exports.getMovies = async (req, res) => {
    try {
        const movies = await prisma.movie.findMany();

        res.status(200).json(movies);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Get Movie By Id
exports.getMovieById = async (req, res) => {
    try {

        const id = parseInt(req.params.id);

        const movie = await prisma.movie.findUnique({
            where: {
                id
            }
        });

        if (!movie) {
            return res.status(404).json({
                message: "Movie not found"
            });
        }

        res.status(200).json(movie);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};

// Update Movie
exports.updateMovie = async (req, res) => {

    try {

        const id = parseInt(req.params.id);

        const { title, genre, year, description } = req.body;

        const existingMovie = await prisma.movie.findUnique({
            where: { id }
        });

        if (!existingMovie) {
            return res.status(404).json({
                message: "Movie not found"
            });
        }

        const updatedMovie = await prisma.movie.update({
            where: { id },
            data: {
                title,
                genre,
                year,
                description
            }
        });

        res.status(200).json(updatedMovie);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

// Delete Movie
exports.deleteMovie = async (req, res) => {

    try {

        const id = parseInt(req.params.id);

        const existingMovie = await prisma.movie.findUnique({
            where: { id }
        });

        if (!existingMovie) {

            return res.status(404).json({
                message: "Movie not found"
            });

        }

        await prisma.movie.delete({
            where: {
                id
            }
        });

        res.status(200).json({
            message: "Movie deleted successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};