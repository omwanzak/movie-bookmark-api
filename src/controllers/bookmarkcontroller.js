const prisma = require("../prisma");

// Create Bookmark
exports.createBookmark = async (req, res) => {
    try {

        const { userId, movieId } = req.body;

        // Check if the user exists
        const user = await prisma.user.findUnique({
            where: {
                id: userId
            }
        });

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        // Check if the movie exists
        const movie = await prisma.movie.findUnique({
            where: {
                id: movieId
            }
        });

        if (!movie) {
            return res.status(404).json({
                message: "Movie not found"
            });
        }

        // Check if the bookmark already exists
        const existingBookmark = await prisma.bookmark.findFirst({
            where: {
                userId,
                movieId
            }
        });

        if (existingBookmark) {
            return res.status(409).json({
                message: "Movie already bookmarked"
            });
        }

        // Create bookmark
        const bookmark = await prisma.bookmark.create({
            data: {
                userId,
                movieId
            }
        });

        res.status(201).json(bookmark);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};
// Get All Bookmarks
exports.getBookmarks = async (req, res) => {
    try {

        const bookmarks = await prisma.bookmark.findMany({
            include: {
                user: true,
                movie: true
            }
        });

        res.status(200).json(bookmarks);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};
// Delete Bookmark
exports.deleteBookmark = async (req, res) => {

    try {

        const id = parseInt(req.params.id);

        const bookmark = await prisma.bookmark.findUnique({
            where: {
                id
            }
        });

        if (!bookmark) {

            return res.status(404).json({
                message: "Bookmark not found"
            });

        }

        await prisma.bookmark.delete({
            where: {
                id
            }
        });

        res.status(200).json({
            message: "Bookmark deleted successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};
// Get Bookmarks By User
exports.getBookmarksByUser = async (req, res) => {

    try {

        const userId = parseInt(req.params.userId);

        const bookmarks = await prisma.bookmark.findMany({
            where: {
                userId
            },
            include: {
                movie: true
            }
        });

        res.status(200).json(bookmarks);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};