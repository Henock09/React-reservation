import React from 'react'
import { useParams, Link } from 'react-router-dom'

const ServicesDetails = () => {
    
        const SERVICES = [
            {id: 'spa', title: 'Spa et Bien-être', short: 'Détendez-vous avec nos soins spa exclusifs.'},
            {id: 'dining', title: 'Restaurant Gastronomique', short: 'Savourez une cuisine raffinée préparée par nos chefs.'},
            {id: 'pool', title: 'Piscine & Rooftop', short: "Profitez de notre piscine chauffée et du rooftop avec vue."},
            {id: 'gym', title: 'Salle de Sport', short: 'Restez en forme avec nos équipements modernes disponibles 24/7.'},
            {id: 'concierge', title: 'Service de Conciergerie', short: "Laissez-nous organiser vos excursions et réservations."},
    ];

    const { id } = useParams()
    function recuperation(){
        const serviceTrouve = SERVICES.find(services => services.id === id)
    }
    return (
        <div>
            <h1> {id} </h1>
            <p>{SERVICES.title}</p>
            <p>{SERVICES.short}</p>
        </div>
    )
}

export default ServicesDetails