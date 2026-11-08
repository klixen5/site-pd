import { registerUser } from '../../api/auth'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export function useRegister() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    if (formData.password !== formData.confirmPassword) {
      setError('Пароли не совпадают')
      setLoading(false)
      return
    }

    try {
      const response = await registerUser({
          name: formData.name,
          email: formData.email,
          password: formData.password
        })

      const data = await response.json()

      if (response.ok) {
        navigate('/login', {
          state: { message: 'Регистрация успешна! Теперь вы можете войти.' }
        })
      } else {
        setError(data.error || 'Ошибка при регистрации')
      }
    } catch (err) {
      setError('Ошибка подключения к серверу')
    } finally {
      setLoading(false)
    }
  }

  return { formData, loading, error, handleChange, handleSubmit }
}
