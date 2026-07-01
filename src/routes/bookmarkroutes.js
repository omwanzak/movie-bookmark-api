const express = require("express");
const router = express.Router();

const bookmarkController = require("../controllers/bookmarkcontroller");

// Create Bookmark
router.post("/", bookmarkController.createBookmark);


router.get("/", bookmarkController.getBookmarks);

router.get("/user/:userId", bookmarkController.getBookmarksByUser);

router.delete("/:id", bookmarkController.deleteBookmark);

module.exports = router;