const cartStorageKey = 'furniture-cart'

export const getCartFromStorage = () => {
    if (typeof window === 'undefined') {
        return []
    }

    let serializedCart
    try {
        serializedCart = window.localStorage.getItem(cartStorageKey)
    } catch (error) {
        console.error('Unable to read the cart from localStorage.', error)
        return []
    }

    if (!serializedCart) {
        return []
    }

    try {
        const cart = JSON.parse(serializedCart)
        if (!Array.isArray(cart)) {
            throw new TypeError('Saved cart data must be an array.')
        }

        const validCart = cart.filter((item) =>
            item &&
            typeof item === 'object' &&
            !Array.isArray(item) &&
            item._id !== undefined &&
            item._id !== null &&
            Number.isInteger(item.quantity) &&
            item.quantity > 0
        )

        if (validCart.length !== cart.length) {
            console.warn('Invalid items in the saved cart were ignored.')
        }

        return validCart
    } catch (error) {
        console.error('Unable to parse the saved cart from localStorage.', error)
        try {
            window.localStorage.removeItem(cartStorageKey)
        } catch (removeError) {
            console.error('Unable to remove invalid cart data from localStorage.', removeError)
        }
        return []
    }
}

export const saveCartToStorage = (cart) => {
    if (typeof window === 'undefined') {
        return
    }

    try {
        window.localStorage.setItem(cartStorageKey, JSON.stringify(cart))
    } catch (error) {
        console.error('Unable to save the cart to localStorage.', error)
    }
}
