import { useState } from "react";

export const useImageUpload = () => {
    const [loading, setLoading] = useState(false);

    const handleUploadImage = async (file: File): Promise<string> => {
        setLoading(true);

        try {
            const formData = new FormData();

            formData.append("file", file);
            formData.append(
                "upload_preset",
                import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET
            );

            const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;

            const response = await fetch(
                `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
                {
                    method: "POST",
                    body: formData,
                }
            );


            if (!response.ok) {
                return "";
            }

            const data = await response.json();
            return data.secure_url ?? "";
        } catch (error) {
            console.error("Image upload failed:", error);
            return "";
        } finally {
            setLoading(false);
        }
    };

    return {
        handleUploadImage,
        loading,
    };
};