import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../components/api/axios'
import services from '../data/servicesData'

const cardStyle = {
  border: '1px solid #ddd',
  borderRadius: 8,
  padding: 16,
  width: 260,
  boxShadow: '0 2px 6px rgba(17, 103, 152, 0.08)',
}

const Services = () => {

    const [SERVICES, setServices] = useState([])
    useEffect(() => {
        api.get('/services').then(response => {
            console.log(response)
            setServices(response.data)
        })


    }, [])
    return (
        <div style={{ padding: 24 }}>
            <h1>Nos services</h1>
            <p>Découvrez les prestations que nous proposons pour rendre votre séjour inoubliable.</p>
            <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginTop: 16 }}>
                {
                    SERVICES.map((service) => {
                    return (
                        <Link to={"/services/" + service.id}>
                            <div style={cardStyle}>
                                <p style={{ margin: '8px 0', color: '#fa9508' }}>{service.id}</p>
                                <p style={{ margin: '8px 0', color: '#cf810a' }}>{service.title}</p>
                                <p style={{ margin: '8px 0', color: '#c77e11' }}>{service.short}</p>
                            </div>
                        </Link>);
                    })
                }
            </div>
        </div>
  )
}

export default Services