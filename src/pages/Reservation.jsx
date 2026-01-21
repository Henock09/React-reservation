import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../components/api/axios'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './../style.css'

function Reservation() {
  // const [count, setCount] = useState(0)
  const CHAMBRES =[
    {id: 1, type: 'Pièce simple', prix:50000},
    {id: 2, type: 'Chambre salon', prix:80000},
    {id: 3, type: '2 Chambre salon', prix:150000},
    {id: 4, type: 'Suite', prix:200000},
  ]


  const [nomComplet, setNomComplet] = useState('');
  const [numero, setNumero] = useState('');
  const [numeroCNI, setNumeroCNI] = useState('');
  const [duree, setDuree] = useState('');
  const [chambreId, setChambreId] = useState('');
  const [reservations, setReservations] = useState([]);
    useEffect(() => {
        api.get('/reservations').then(response => {
            console.log(response)
            setReservations(response.data)
        })
    }, [])



  function ajouter({nomComplet, numero, numeroCNI, duree, chambreId}){
    console.log (chambreId)
    let reservation = {
      id: Date.now(),
      date: Date.now(),
      nomComplet: nomComplet,
      numero: numero,
      numeroCNI: numeroCNI,
      duree: duree,
      statut: "En Attente",
      chambre: CHAMBRES.find(chambre => chambre.id == chambreId)
    }

    setReservations([reservation, ...reservations, ])
  }

  function changerStatut({id, nouveauStatut}) {
    console.log (id, nouveauStatut)
    const reservationsMisAJour = reservations.map(
      (reservation) => reservation.id == id ? {...reservation, statut:
        nouveauStatut} : reservation
      )
      setReservations(reservationsMisAJour)
  }

  function supprimerReservation(id) {
    const reservationsMisAJour = reservations.filter(
      (reservation) => reservation.id != id)
    setReservations(reservationsMisAJour)
  }

  return (
    <>
        <div className="Reservations-container">
        {/* <h1>Gestion des Réservations</h1> */}
            <div className="form-container">
                <div className="form-group">
                    <label htmlFor="nom" className="form-label">Entrez le nom du client</label>
                    <input type="text" id="nom" value={nomComplet} onChange={(event)=>
                        setNomComplet(event.target.value)
                    } />
                </div>
                <div className="form-group">
                    <label htmlFor="numero" className="form-label">Entrez le numero du client</label>
                    <input type="text" id="numero" value={numero} onChange={(event)=>
                      setNumero(event.target.value)
                    } />
                </div>
                <div className="form-group">
                    <label htmlFor="numeroCNI" className="form-label">Entrez le numero CNI du client</label>
                    <input type="text" id="numeroCNI" value={numeroCNI} onChange={(event)=>
                        setNumeroCNI(event.target.value)
                    } />
                </div>
                <div className="form-group">
                    <label htmlFor="duree" className="form-label">Entrez la durée du séjour</label>
                    <input type="text" id="duree" value={duree} onChange={(event)=>
                      setDuree(event.target.value)
                    } />
                </div>
                <div className="form-group">
                    <label htmlFor="chambreId" className="form-label">Entrez le type de chambre</label>
                    <select id="chambreId" value={chambreId} onChange={(event)=>{
                        // console.log (event.target.value)
                        setChambreId(event.target.value)}
                    }>
                    <option value="">---</option>
                {
                    CHAMBRES.map((chambre) => {
                        return(
                        <option value={chambre.id}>{chambre.type}</option>
                    )
                    })
                }
                    </select>
                </div>
            </div>
            <div className="reservations-section">
                <div className="reservations-actions">
                    <button id="btnEnregistrer" onClick={()=>{
                        // console.log (chambreId)
                        if (nomComplet == "" || numero == "" || numeroCNI == "" || duree == 0 || chambreId == "") {
                        alert("veillez remplir tous les champs");
                        return;
                        }
                        api.post('/reservations', {
                            id: Date.now(),
                            date: Date.now(),
                            nomComplet: nomComplet,
                            numero: numero,
                            numeroCNI: numeroCNI,
                            duree: duree,
                            statut: "En Attente",
                            chambre: CHAMBRES.find(chambre => chambre.id == chambreId)
                        }).then (response => {setReservations([reservations, response.data])
                        })  


                    
                    ajouter({nomComplet: nomComplet, numero: numero, numeroCNI: numeroCNI, duree: duree, chambreId: chambreId})
                    setChambreId('')
                    setNomComplet('')
                    setNumero('')
                    setNumeroCNI('')
                    setDuree('')
                    
                    }}>
                    Enregistrer
                    </button>
                </div>
            
                <div className="reservations-list">
                {
                    reservations.map((reservation)=>{
                    return (
                        <div key={reservation.id} className="reservation-card">
                            <div>
                                <p className="client-info">
                                <span>Nom du client: </span>{reservation.nomComplet}
                                </p>
                                <p className="client-info">
                                    <span>Type de chambre: </span> {reservation.chambre.type}
                                </p>
                                <div className="client-status">
                                    <p className="client-info">
                                        {reservation.statut}
                                    </p>
                                </div>
                            </div>
                            <div className="reservation-actions">
                                <button id="btnConfirmer" onClick={()=>{
                                    api.patch('/reservations/' + reservation.id, {
                                        "statut": "Confirmée"
                                    }).then (response => {
                                        console.log ('/reservations/' + reservation.id)
                                        setReservations(reservations.map(res => res.id == reservation.id ? response.data : res))
                                        changerStatut({id: reservation.id, nouveauStatut: "Confirmée"})
                                    })
                                }}>
                                Confirmer
                                </button>
                                <button id="btnAnnuler" onClick={()=>{
                                    api.patch('/reservations/' + reservation.id, {
                                        "statut": "Annulée"
                                    }).then (response => {
                                        console.log ('/reservations/' + reservation.id)
                                        setReservations(reservations.map(res => res.id == reservation.id ? response.data : res))
                                        changerStatut({id: reservation.id, nouveauStatut: "Annulée"})
                                    })
                                    // changerStatut({id: reservation.id, nouveauStatut: "Annulée"})
                                }}>
                                Annuler
                                </button>
                                <button id="btnSupprimer" onClick={()=>{
                                    api.delete('/reservations/' + reservation.id).then (response => {
                                        // console.log ('/reservations/' + reservation.id)
                                        setReservations(reservations.filter(res => res.id !== reservation.id ? response.data : res))
                                        supprimerReservation(reservation.id)
                                        console.log ('Réservation supprimée')
                                    })
                                    
                                }}>
                                Supprimer
                                </button>
                            </div>
                        </div>
                        )
                        })
                    }
                </div>
            </div>
        </div>
    </>
    )
}

export default Reservation