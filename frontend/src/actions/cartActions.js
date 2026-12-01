import axios from "axios"
import { addCartItemRequest, addCartItemSuccess } from "../slices/cartSlice"

export const addCartItem = (id, quantity) => async (dispatch) => {
    try {

        dispatch(addCartItemRequest)
        const { data } = await axios.get(`/api/v1/book/${id}`)
        dispatch(addCartItemSuccess({
            book: data.book._id,
            name: data.book.title,
            price: data.book.price,
            image: data.book.images[0].image,
            stock: data.book.stock,
            quantity
        }))
    } catch (error) {

    }

}