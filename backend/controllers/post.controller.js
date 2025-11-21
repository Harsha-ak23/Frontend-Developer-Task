import Post from "../models/post.model.js";
import User from "../models/user.model.js";

export const createPostController = async (req, res) => {
  try {
    const postDetails = req.body;
    const userId = req.user.id;
    if (!postDetails.title || !postDetails.description) {
      return res
        .status(400)
        .json({ success: false, message: "Please fill all required field" });
    }
    const newPost = new Post({ ...postDetails, userId: userId });
    await newPost.save();
    await User.findByIdAndUpdate(
      userId,
      { $push: { posts: newPost._id } },
      { new: true }
    );

    res.status(201).json({
      success: true,
      message: "New post created successfully",
      newPost,
    });
  } catch (error) {
    console.log("Server Error in create post API : ", error.message);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};
export const getPostByIdController = async (req, res) => {
  try {
    const postId = req.params;
    if (!postId) {
      return res
        .status(400)
        .json({ success: false, message: "Please provide a postId" });
    }
    const postDetail = await Post.findById(postId);
    if (!postDetail) {
      return res
        .status(404)
        .json({ success: false, message: "Post not found" });
    }
    res.status(200).json({ success: true, message: "Post found", postDetail });
  } catch (error) {
    console.log("Server Error in get post by Id API : ", error.message);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};
export const getAllPostController = async (req, res) => {
  try {
    const posts = await Post.find({});
    res.status(200).json({ success: true, message: "All Posts", posts });
  } catch (error) {
    console.log("Server Error in get all post API : ", error.message);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};
export const updatePostController = async (req, res) => {
  try {
    const postId = req.params;
    const postDetails = req.body;
    if (!postId || !postDetails) {
      return res.status(400).json({
        success: false,
        message: "Please provide a post Id and updated post data",
      });
    }
    const updatedPost = await Post.findByIdAndUpdate(postId, postDetails, {
      new: true,
      runValidators: true,
    });
    if (!updatedPost) {
      return res
        .status(404)
        .json({ success: false, message: "Post not found" });
    }
    res.status(200).json({
      success: true,
      message: "Post Updated successfully",
      updatedPost,
    });
  } catch (error) {
    console.log("Server Error in update post API : ", error.message);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};
export const deletePostController = async (req, res) => {
  try {
    const postId = req.params;
    if (!postId) {
      return res
        .status(400)
        .json({ success: false, message: "Please provide post Id" });
    }
    const deletedPost = await Post.findByIdAndDelete(postId);
    if (!deletedPost) {
      return res
        .status(404)
        .json({ success: false, message: "Post not found" });
    }
    res
      .status(200)
      .json({ success: true, message: "Post Deleted successfully" });
  } catch (error) {
    console.log("Server Error in delete post API : ", error.message);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};
