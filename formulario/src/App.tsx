
import './App.css'
import {useForm} from 'react-hook-form'
import { useEffect, useState } from 'react'
import {z} from 'zod'
import {zodResolver} from '@hookform/resolvers/zod'
import {Navbar} from "./components/Navbar"
import {Modal} from "./components/Modal"




const zodCliente = z.object({
  primer_nombre: z.string().min(1, 'El primer nombre es obligatorio'),
  segundo_nombre: z.string().optional(),
  primer_apellido: z.string().min(1, 'El primer apellido es obligatorio'),
  segundo_apellido: z.string().optional(),
  email: z.string().email('El correo no es válido'),
  telefono: z.string().min(7, 'El teléfono debe tener al menos 10 dígitos'),
  direccion: z.string().min(5, 'La dirección debe tener al menos 5 caracteres'),
})


type cliente = {
  primer_nombre: string,
  segundo_nombre: string,
  primer_apellido: string,
  segundo_apellido: string,
  email: string,
  telefono: string,
  direccion: string,}

function App() {
  const {register, handleSubmit,formState : {errors,isSubmitting},reset} = useForm<cliente>({
    resolver: zodResolver(zodCliente),
    defaultValues: {
      primer_nombre: '',
      segundo_nombre: '',
      primer_apellido: '',
      segundo_apellido: '',
      email: '',
      telefono: '',
      direccion: '',
    }
  })

  
  const [clientes, setClientes] = useState<cliente[]>([])
  const [open, setOpen] = useState(false)


  
  useEffect(() => {
    console.log("clientes actualizados:", clientes);
  }, [clientes]);

  const onSubmit = (data: cliente) => {
    setClientes((prevClientes) => [...prevClientes, data]);
    reset();
    setOpen(false)
  } 

  return (
    <>
      <Navbar onOpen={() => setOpen(true)} />
     
        <Modal isOpen={open} onClose={() => setOpen(false)} title="Agregar cliente">
          <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'grid', gap: 8 }}>

            <input {...register('primer_nombre')} placeholder="Primer nombre" className='border-red'/>
            {errors.primer_nombre && <span style={{ color: 'orange' }}>{errors.primer_nombre.message?.toString()}</span>}

            <input {...register('segundo_nombre')} placeholder="Segundo nombre" />

            <input {...register('primer_apellido')} placeholder="Primer apellido" />
            {errors.primer_apellido && <span style={{ color: 'orange' }}>{errors.primer_apellido.message?.toString()}</span>}

            <input {...register('segundo_apellido')} placeholder="Segundo apellido" />

            <input {...register('email')} placeholder="Email" />
            {errors.email && <span style={{ color: 'orange' }}>{errors.email.message?.toString()}</span>}

            <input {...register('telefono')} placeholder="Teléfono" />
            {errors.telefono && <span style={{ color: 'orange' }}>{errors.telefono.message?.toString()}</span>}

            <input {...register('direccion')} placeholder="Dirección"  />
            {errors.direccion && <span style={{ color: 'orange' }}>{errors.direccion.message?.toString()}</span>}

            <div style={{ display: 'flex', gap: 8 }}>
              <button type="button" className="btn" onClick={() => setOpen(false)}>Cancelar</button>
              <button type="submit" className="btn" disabled={isSubmitting}>Guardar</button>
            </div>
          </form>
        </Modal>
      <main style={{ padding: 20 }}>
        <h1>Clientes</h1>
        {clientes.length === 0 ? <p>No hay clientes registrados</p> : (
          <ul>
            {clientes.map((c, i) => (
              <li key={i} style={{ marginBottom: 8 }}>
                <strong>{c.primer_nombre} {c.segundo_nombre} {c.primer_apellido} {c.segundo_apellido}</strong><br />
                {c.email} — {c.telefono}<br />
                {c.direccion}
              </li>
            ))}
          </ul>
        )}
      </main>
      
    </>
  )
}

export default App
