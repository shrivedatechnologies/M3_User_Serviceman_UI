
export const compressImage = (file) => {
    return new Promise((resolve, reject) => {
        if (!file) {
            reject(new Error("Please select an image."));
            return;
        }

        const allowedTypes = ["image/jpeg", "image/jpg", "image/png"];

        if (!allowedTypes.includes(file.type)) {
            reject(new Error("Only JPG, JPEG, and PNG images are allowed."));
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            reject(new Error("Image size must be less than 5MB."));
            return;
        }

        const reader = new FileReader();

        reader.onload = (event) => {
            const image = new Image();

            image.onload = () => {
                const canvas = document.createElement("canvas");

                const maxWidth = 1200;
                const scale = Math.min(1, maxWidth / image.width);

                canvas.width = Math.round(image.width * scale);
                canvas.height = Math.round(image.height * scale);

                const context = canvas.getContext("2d");

                context.drawImage(
                    image,
                    0,
                    0,
                    canvas.width,
                    canvas.height
                );

                const compressedImage = canvas.toDataURL(
                    "image/jpeg",
                    0.7
                );

                resolve(compressedImage);
            };

            image.onerror = () => {
                reject(new Error("Unable to process this image."));
            };

            image.src = event.target.result;
        };

        reader.onerror = () => {
            reject(new Error("Unable to read the selected image."));
        };

        reader.readAsDataURL(file);
    });
};
