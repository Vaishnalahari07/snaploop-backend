import express from "express";
import multer from "multer";

const router = express.Router();
const storage = multer.diskStorage({

    destination: function (req, file, cb) {

        cb(null, "uploads/");

    },

    filename: function (req, file, cb) {

        cb(null, Date.now() + "-" + file.originalname);

    }

});
const fileFilter = (req, file, cb) => {

    const allowedTypes = ["image/jpeg", "image/png"];

    if (allowedTypes.includes(file.mimetype)) {

        cb(null, true);

    } else {

        cb(new Error("Only JPG and PNG files are allowed"), false);

    }

};
const upload = multer({

    storage: storage,

    limits: {

        fileSize: 1 * 1024

    },

    fileFilter: fileFilter

});

router.get("/profile", (req, res) => {

    res.status(200).json({

        success: true,

        message: "Welcome to SnapLoop"

    });

});
router.post("/upload", (req, res) => {

    upload.single("photo")(req, res, (err) => {

        if (err) {

            return res.status(400).json({

                success: false,

                message: err.message

            });

        }

        if (!req.file) {

            return res.status(400).json({

                success: false,

                message: "Please upload a file"

            });

        }

        res.status(200).json({

            success: true,

            message: "Photo Uploaded Successfully",

            file: req.file

        });

    });

});

export default router;