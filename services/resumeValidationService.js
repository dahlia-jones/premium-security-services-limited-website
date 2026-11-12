
const path = require("path");
const yauzl = require("yauzl");

const MAX_FILE_SIZE = 3 * 1024 * 1024;
const MAX_ZIP_ENTRIES = 1000;
const MAX_UNCOMPRESSED_SIZE = 25 * 1024 * 1024;

// ==========================================
// PDF FORMAT CHECK
// ==========================================

function isPdf(buffer) {
    if (!Buffer.isBuffer(buffer) || buffer.length < 10) {
        return false;
    }

    const header = buffer.subarray(0, 8).toString("ascii");

    const validHeader = /^%PDF-[12]\.\d/.test(header);

    const tail = buffer
        .subarray(Math.max(0, buffer.length - 2048))
        .toString("latin1");

    return validHeader && tail.includes("%%EOF");
}

// ==========================================
// DOCX STRUCTURE CHECK
// ==========================================

function isDocx(buffer) {
    return new Promise((resolve) => {

        if (
            !Buffer.isBuffer(buffer) ||
            buffer.length < 4 ||
            !buffer.subarray(0, 4).equals(
                Buffer.from([0x50, 0x4b, 0x03, 0x04])
            )
        ) {
            return resolve(false);
        }

        yauzl.fromBuffer(
            buffer,
            {
                lazyEntries: true,
                validateEntrySizes: true,
                strictFileNames: true
            },
            (error, zipfile) => {

                if (error || !zipfile) {
                    return resolve(false);
                }

                const entries = new Set();

                let count = 0;
                let totalSize = 0;
                let finished = false;

                function finish(result) {
                    if (finished) return;
                    finished = true;
                    zipfile.close();
                    resolve(result);
                }

                zipfile.on("error", () => finish(false));

                zipfile.on("entry", (entry) => {
                    if (finished) return;

                    count++;
                    totalSize += entry.uncompressedSize;

                    const name = entry.fileName;

                    if (
                        count > MAX_ZIP_ENTRIES ||
                        totalSize > MAX_UNCOMPRESSED_SIZE ||
                        name.includes("\\") ||
                        name.startsWith("/") ||
                        name.split("/").includes("..") ||
                        (entry.generalPurposeBitFlag & 0x1)
                    ) {
                        return finish(false);
                    }

                    const lowerName = name.toLowerCase();

                    // Reject macro and embedded-object locations.
                    if (
                        lowerName.includes("vbaproject") ||
                        lowerName.startsWith("word/embeddings/") ||
                        lowerName.startsWith("word/activex/")
                    ) {
                        return finish(false);
                    }

                    if (entries.has(lowerName)) {
                        return finish(false);
                    }

                    entries.add(lowerName);
                    zipfile.readEntry();
                });

                zipfile.on("end", () => {
                    finish(
                        entries.has("[content_types].xml") &&
                        entries.has("_rels/.rels") &&
                        entries.has("word/document.xml")
                    );
                });

                zipfile.readEntry();
            }
        );
    });
}

// ==========================================
// MAIN RÉSUMÉ VALIDATOR
// ==========================================

async function validateResume(file) {

    if (!file || !Buffer.isBuffer(file.buffer)) {
        return {
            valid: false,
            error: "Please upload your résumé."
        };
    }

    if (
        file.buffer.length === 0 ||
        file.buffer.length > MAX_FILE_SIZE
    ) {
        return {
            valid: false,
            error: "Your résumé must be 3 MB or smaller."
        };
    }

    const extension = path.extname(
        file.originalname
    ).toLowerCase();

    if (extension === ".pdf") {
        if (!isPdf(file.buffer)) {
            return {
                valid: false,
                error: "The uploaded PDF is not valid."
            };
        }
    } else if (extension === ".docx") {
        if (!(await isDocx(file.buffer))) {
            return {
                valid: false,
                error: "The uploaded DOCX is not valid."
            };
        }
    } else {
        return {
            valid: false,
            error: "Only PDF and DOCX résumés are accepted."
        };
    }

    return {
        valid: true,
        fileType: extension
    };
}

module.exports = {
    validateResume
};
