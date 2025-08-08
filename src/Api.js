import axios from 'axios';





export const baseURL = 'http://localhost:2015/api' 
const ApiClient = axios.create({
    baseURL: baseURL
});

ApiClient.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

ApiClient.interceptors.response.use(
    (res) => res,
    (err) => {
        if (err.status){
            if (err.status === 401){
                console.error("Sessão expirada");
                alert("Sessão expirada");
                localStorage.removeItem("token");
                window.location.href = "/login"; 
            }
            else if (err.status === 403){
                console.log("Permissão negada");
                alert("Permissão negada");
            }
            else {
                console.error("Erro no servidor");
                alert("Erro no servidor");
            }
        }
        else if (!err.response) {
            console.error("Erro de rede: servidor fora do ar ou sem internet.");
            alert("Erro de conexão com o servidor. Tente novamente mais tarde.");
    }
        return Promise.reject(err);
    }
)


export const logIn = async (userPass) => {
    try {
        const res = await ApiClient.post('/login', userPass);
        return res;
    }
    catch (err) {
        console.log(err);
    }
}

export const getCarsList = async (available) => {
    
    try{
        const response = await ApiClient.get(`/listCars`, {params:{available:available}});
        console.log(response.data);
        return response.data;
        
    }
    catch(error){
        console.error(error);
        throw error;
    }
}

export const getLoansList = async () => {
    
    try{
        const response = await ApiClient.get(`/activeLoans`);
        console.log(response.data);
        return response.data;
        
    }
    catch(error){
        console.error(error);
        throw error;
    }
}


export const insertNewCar = async (data) => {
    try {
        const res = await ApiClient.post('/insertNewCar', data);
        console.log(res);
        return res;
    }
    catch (err){
        console.error(err);
        return null;
    }
}

export const removeCar = async (id) => {
    try {
        const res = await ApiClient.get('/removeCar', {params: {id: id}});
        return res;
    }
    catch (err){
        return null;
    }
}