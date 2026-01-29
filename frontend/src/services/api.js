import axios from 'axios';

const API_URL = 'http://localhost:8000';

export const uploadFile = async (file) => {
    const formData = new FormData();
    formData.append('file', file);

    const response = await axios.post(`${API_URL}/upload`, formData, {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    });
    return response.data;
};

export const getDocument = async (id) => {
    const response = await axios.get(`${API_URL}/documents/${id}`);
    return response.data;
};
