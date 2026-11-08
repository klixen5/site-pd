import { useReducer, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { type Req, type Res } from './contracts'
import { reducer, initState } from './reducer'

export function useLogin() {
  const [state, dispatch] = useReducer(reducer, initState)
  const navigate = useNavigate()

  function changeFormData(
    field: 'email' | 'password',
    value: string
  ) : void {
    switch (field) {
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
    }
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>): Promise<void> {
    e.preventDefault()

    dispatch({ type: 'setPending' })
    try {
      const body: Req = {
        email: state.formData.email,
        password: state.formData.password
      }

      const response = await fetch('/api/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(body)
      })

      const data: Res = await response.json()

      if (!response.ok) {
        dispatch({ type: 'setRejected', error: 'error' in data ? data.error : 'Ошибка при входе' })
        return
      }

      if ('error' in data) {
        dispatch({ type: 'setRejected', error: data.error })
      } else {
        localStorage.setItem('token', data.token)
        localStorage.setItem('user', JSON.stringify(data.user))
        navigate('/home')
      }
    } catch {
      dispatch({ type: 'setRejected', error: 'Ошибка подключения к серверу' })
    }
  }

  return [state, changeFormData, handleSubmit] as const
}

