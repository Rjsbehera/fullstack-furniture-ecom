const whistlistStorageKey = 'furniture-whistlist'

export const getWhistlistFromStorage = () => {
    if (typeof window === 'undefined') {
        return []
    }

    let serializedWhistlist
    try {
        serializedWhistlist = window.localStorage.getItem(whistlistStorageKey)
    } catch (error) {
        console.error('Unable to read the wishlist from localStorage.', error)
        return []
    }

    if (!serializedWhistlist) {
        return []
    }

    try {
        const whistlist = JSON.parse(serializedWhistlist)
        if (!Array.isArray(whistlist)) {
            throw new TypeError('Saved wishlist data must be an array.')
        }

        const validItems = whistlist.filter((item) =>
            item &&
            typeof item === 'object' &&
            !Array.isArray(item) &&
            item._id !== undefined &&
            item._id !== null
        )

        if (validItems.length !== whistlist.length) {
            console.warn('Invalid items in the saved wishlist were ignored.')
        }

        return validItems
    } catch (error) {
        console.error('Unable to parse the saved wishlist from localStorage.', error)
        try {
            window.localStorage.removeItem(whistlistStorageKey)
        } catch (removeError) {
            console.error('Unable to remove invalid wishlist data from localStorage.', removeError)
        }
        return []
    }
}

export const saveWhistlistToStorage = (whistlist) => {
    if (typeof window === 'undefined') {
        return
    }

    try {
        window.localStorage.setItem(whistlistStorageKey, JSON.stringify(whistlist))
    } catch (error) {
        console.error('Unable to save the wishlist to localStorage.', error)
    }
}
