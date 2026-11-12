
const multer = require("multer");
const path = require("path");

// ==========================================
// PSSL RÉSUMÉ UPLOAD CONFIGURATION
// ==========================================

const MAX_FILE_SIZE = 3 * 1024 * 1024;

const allowedExtensions = new Set([
    ".pdf",
    ".docx"
]);

const allowedMimeTypes = new Set([
    "application/pdf",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
]);

// ==========================================
// INITIAL FILE FILTER
// ==========================================

function resumeFileFilter(req, file, callback) {

    const extension = path.extname(
        file.originalname
    ).toLowerCase();

    if (
        !allowedExtensions.has(extension) ||
        !allowedMimeTypes.has(file.mimetype)
    ) {
        return callback(
            new Error("INVALID_RESUME_TYPE")
        );
    }

    callback(null, true);
}

// ==========================================
// MULTER CONFIGURATION
// ==========================================

const upload = multer({

    // Do not save uploaded files to disk.
    storage: multer.memoryStorage(),

    fileFilter: resumeFileFilter,

    limits: {
        fileSize: MAX_FILE_SIZE,
        files: 1,
        fields: 8,
        parts: 9,
        fieldSize: 10 * 1024,
        fieldNameSize: 100
    }

});

// ==========================================
// UPLOAD ERROR HANDLING
// ==========================================

function uploadResume(req, res, next) {

    upload.single("resume")(req, res, (error) => {

        if (!error) {
            return next();
        }

        let message =
            "Unable to process your résumé. Please try again.";

        if (error instanceof multer.MulterError) {

            if (error.code === "LIMIT_FILE_SIZE") {
                message =
                    "Your résumé must be 3 MB or smaller.";
            } else if (
                error.code === "LIMIT_UNEXPECTED_FILE" ||
                error.code === "LIMIT_FILE_COUNT"
            ) {
                message =
                    "Please upload only one résumé.";
            }

        } else if (error.message === "INVALID_RESUME_TYPE") {
            message =
                "Please upload a PDF or DOCX résumé.";
        }

        return res.status(400).render("pages/careers", {
            formData: {},
            messages: [],
            errors: [message],
            csrfToken: res.locals.csrfToken || ""
        });

    });
}

module.exports = {
    uploadResume
};
