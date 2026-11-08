import { useReducer, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { type Res, type Req } from './contracts'
import { reducer, initState } from './reducer'


export function useRegister() {
  const [state, dispatch] = useReducer(reducer, initState)
  const navigate = useNavigate()

  function changeFormData(
    field: 'name' | 'email' | 'password' | 'confirmPassword',
    value: string
  ) : void {
    switch (field) {
      case 'name':
        dispatch({
          type: 'changeName',
          name: value
        })
        break
      case 'email':
        dispatch({
          type: 'changeEmail',
          email: value
        })
        break
      case 'password': 
        dispatch({
          type: 'changePassword',
          password: value
        })
        break
      case 'confirmPassword':
        dispatch({
          type: 'changeConfirmPassword',
          confirmPassword: value
        })     
        break 
    }
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>): Promise<void> {
    e.preventDefault()

    const { formData } = state

    if (formData.password !== formData.confirmPassword) {
      dispatch({
        type: 'setRejected',
        error: 'Пароли не совпадают'
      })
      return
    }
    
    dispatch({ type: 'setPending' })
    try {
      const body: Req = {
        name: formData.name,
        email: formData.email,
        password: formData.password
      }

      const response = await fetch('/api/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(body)
      })

      const data: Res = await response.json()

      if (response.ok) {
        dispatch({ type: 'setFulfilled' })
        navigate('/login')
      } else {
        dispatch({
          type: 'setRejected',
          error: 'error' in data ? data.error : 'Ошибка при регистрации'
        })
      }
    } catch (err) {
      dispatch({
        type: 'setRejected',
        error: 'Ошибка подключения к серверу'
      })
    }
  }

  return [state, changeFormData, handleSubmit] as const
}