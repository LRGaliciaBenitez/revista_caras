import { useState } from "react";

interface FormData {
    nombre: string;
    email: string;
}

const useSuscripcionForm = () => {

    const [formData, setFormData] = useState<FormData>({
        nombre: "",
        email: "",
    });

    const [enviado, setEnviado] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const {name, value} = e.target;

        setFormData(prev => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if(formData.nombre.trim() === "" || formData.email.trim() === "") {
            alert("Por favor, completa todos los campos.");
            setEnviado(false);
            return;
        } 
        
        if(!/\S+@\S+\.\S+/.test(formData.email)) {
            alert("Por favor, ingresa un email válido.");
            setEnviado(false);
            return;
        }

        console.log("Se subio la información", formData);
        setEnviado(true);
    }

    return {formData, enviado, handleChange, handleSubmit};
};

export default useSuscripcionForm;
