import axios from "axios"
import {addWishlistItemRequest, addWishlistItemSuccess} from "../slices/wishlistSlice"

export const addWishlistItem = (id) => async (dispatch) => {
    try {
        dispatch(addWishlistItemRequest)
        const {data} = await axios.get(`/api/v1/book/${id}`)
        dispatch(addWishlistItemSuccess(data))
    } catch (error) {

    }
}