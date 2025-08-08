import '../../styles/PopUp.css';

export const RegCars = ({onClose, handleChange, handleSubmitReg, formData}) => {
  
  const close = () => {
    onClose();
  }
  const hchange = (e) => handleChange(e);
  const hsubmit = (e) => {
    handleSubmitReg();
    onClose();
  }
  
  return (
    

    <div className='popup-overlay'>
      <div className='popup'>
        <p className='popup-alert' style={{backgroundColor: '#28a745'}}>Registrar automóvel</p>
        <form onSubmit={hsubmit}>
            <div className='form-group'>
                <label>Apelido</label>
                <input
                
                type="text"
                name="apelido"
                maxLength="15"
                value={formData.apelido}
                onChange={hchange}
                required
                />
            </div>
            <div className='form-group'>
                <label>Placa</label>
                <input
                
                type="text"
                name="placa"
                maxLength="7"
                value={formData.placa}
                onChange={hchange}
                required
                />
            </div>

            <div className='form-group'>
                <label>Modelo do veículo</label>
                <input
                
                type="text"
                name="modelo"
                maxLength="15"
                value={formData.modelo}
                onChange={hchange}
                required
                />
            </div>
            
            <div className='form-group'>
                <label>Marca do veículo</label>
                <input
                
                type="text"
                name="marca"
                maxLength="15"
                value={formData.marca}
                onChange={hchange}
                required
                />
            </div>

            <div className='form-group'>
                <label>Ano</label>
                <input
                
                type="number"
                name="ano"
                value={formData.ano}
                onChange={hchange}
                required
                />
            </div>

            <div className='form-group'>
                <label>Cor do veículo</label>
                <input
                
                type="text"
                name="cor"
                maxLength="10"
                value={formData.cor}
                onChange={hchange}
                required
                />
            </div>

            <button className="popup button" type="submit">Registrar</button>
        </form>
        
        <button className='popup button' onClick={close}>Cancelar</button> 
        
      </div>       
    </div>
  );
};

export default RegCars;