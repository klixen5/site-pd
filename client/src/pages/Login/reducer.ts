type Form = {
  email: string
  password: string
}

type Status = 'idle' | 'pending' | 'fulfilled' | 'rejected'

type State = {
  formData: Form
  status: Status
  error: string | null
}

type Action = {
  type: 'changeEmail'
  email: string
} | {
  type: 'changePassword'
  password: string
} | {
  type: 'setPending' | 'setFulfilled'
} | {
  type: 'setRejected'
  error: string
}


function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'changeEmail': 
      return { 
        ...state, 
        formData: { ...state.formData, email: action.email }
      }
    case 'changePassword':
      return { 
        ...state, 
        formData: { ...state.formData, password: action.password }
      }  
    case 'setPending':
      return { ...state, status: 'pending', error: null}
    case 'setFulfilled':
      return { ...state, status: 'fulfilled', error: null }    
    case 'setRejected':
      return { ...state, status: 'rejected', error: action.error }          
  }
}

const initState: State = {
  formData: {
    email: '',
    password: '',
  },
  status: 'idle',
  error: null
}


export {
  reducer,
  initState
}