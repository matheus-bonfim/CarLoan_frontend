import { useState, useEffect } from 'react'
import "../styles/Home.css";
import { getCarsList, getLoansList, insertNewCar, removeCar } from '../Api.js';
import RegCars from './popup/RegCars.js';


export default function Home() {
    const role = localStorage.getItem("role");
    //const role = 'admin';
    const [availableCarsContent, setAvailableCarsContent] = useState('');
    const [activeLoansContent, setActiveLoansContent] = useState('');
    const [openRegCars, setOpenRegCars] = useState(false);
    const [formData, setFormData] = useState({
            apelido: "",
            placa: "",
            modelo: "",
            marca: "",
            ano: "",
            cor: ""
          });

    const handleChange = (e) => {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmitReg = async () => {
        let data = formData;
        data.ano = parseInt(formData.ano);
        console.log(data);
        const res = await insertNewCar(data);
        if(res){
            alert("Carro inserido");
        }
    }

    const handleRemoveCar = async (e) => {
        const res = await removeCar(e.target.id);
        console.log(res);
        if(res) alert("Carro removido");
        
    }

    const handleLoanCar = async (e) => {
        
    }

    useEffect(() => {
      const fetchDataCars = async () => {
        setAvailableCarsContent("Carregando...");
        const cars_lst = await getCarsList(true);
        setAvailableCarsContent(listCars(cars_lst));
      }
      const fetchDataLoans = async () => {
        setActiveLoansContent("Carregando...");
        const loans_lst = await getLoansList(true);
        setActiveLoansContent(listLoans(loans_lst));
      }

      fetchDataCars();
      fetchDataLoans();
    }, []);
    

    function listCars(cars_lst){
        if (cars_lst.length > 0){
            const content = cars_lst.map((car) => {
                return (
                    <div className="card available" id={car.id}>
                        <div className='card-header'>
                            <p className="car-name">{car.apelido}</p>
                            {role === 'admin' && <button className='exButton' id={car.id} onClick={handleRemoveCar}>Excluir</button>}
                            {role === 'user' && <button className='exButton' id={car.id} onClick={handleLoanCar}>Emprestar</button>}
                        </div>
                        
                        <p className="car-info">{car.modelo} {car.marca} {car.ano} {car.cor}</p>
                    </div>
                )
            })
            return (
                <div>
                    {content}
                </div>)
        }
        else{
            return (
                <div>Não há carros disponíveis</div>
            )
        }
    }
    
    function listLoans(loans_lst){
        console.log(loans_lst);
        if (loans_lst.length > 0){
            const content = loans_lst.map((loan) => {
                //console.log(loan);
                return (
                    <div className="card available">
                        <p className="car-name">{loan.apelido}</p>
                        <p className="car-info"><strong>Responsável:</strong> {loan.nomeResponsavel}</p>
                        <p className='car-info'>{loan.fromDate}</p>
                        <p className='car-info'>{loan.toDate}</p>
                    </div>
                )
            })
            return (
                <div>
                    {content}
                </div>)
        }
        else{
            return (
                <div>Não há empréstimos ativos</div>
            )
        }
    }
    


    return (
    <div className="container">
        <h1 className="title">Sistema de Empréstimo de Carros</h1>
        <div className="grid">
        {/* Carros Disponíveis */}
            
            <div className="panel">
                <div className='panel-header'> 
                    <h2 className="panel-title">Carros Disponíveis</h2>
                    {role === 'admin' && <button className="regButton" onClick={() => setOpenRegCars(true)}>Incluir</button>}
                </div>
                
                <div className="card-list">
                    {availableCarsContent}            
                </div>
            </div>

        {/* Empréstimos Ativos */}
            <div className="panel">
                <div className='panel-header'>
                    <h2 className="panel-title">Empréstimos Ativos</h2>
                </div>
                
                <div>
                    {activeLoansContent}
                </div>
            </div>
        </div>
        <div>{openRegCars && <RegCars onClose={() => setOpenRegCars(false)} handleChange={handleChange} handleSubmitReg={handleSubmitReg} formData={formData}/>}</div>
    </div>
    );
    }
