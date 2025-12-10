import PostMessage from "../models/postModel.js"


const getPosts = async (req, res) => {

    try {
        const PostMessages = await PostMessage.find()

        res.status(200).json(PostMessages)
    } catch (error) {
        console.log(error)
    }
};

const createPost = async (req, res) => {
    try {
        const { title, message, creator, tags, selectedFile } = req.body;

        // Basic validation
        if (!title || !message) {
            return res.status(400).json({ error: "Title and message are required." });
        }

        const newPost = new PostMessage({
            title,
            message,
            creator,
            tags,
            selectedFile,
            createdAt: new Date().toISOString(),
        });

        await newPost.save();

        return res.status(201).json({
            success: true,
            data: newPost,
        });

    } catch (error) {
        console.error("Create Post Error:", error);
        return res.status(500).json({
            success: false,
            error: "Something went wrong while creating the post.",
        });
    }
};

export default {
    getPosts,
    createPost
};