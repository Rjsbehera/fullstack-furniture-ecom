import axios from "axios"

let getProductDetails = async (productId) => {
    let apiBaseUrl = process.env.NEXT_PUBLIC_DYNAMIC_APIBASEURL
    let response = await axios.get(`${apiBaseUrl}products/details/${productId}`)
    return response.data
}

export {getProductDetails}