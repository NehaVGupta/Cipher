const SESSION_KEY = 'satquery.prototype-session'

export const hasPrototypeSession = () => sessionStorage.getItem(SESSION_KEY) === 'active'

export const startPrototypeSession = () => sessionStorage.setItem(SESSION_KEY, 'active')

export const endPrototypeSession = () => sessionStorage.removeItem(SESSION_KEY)