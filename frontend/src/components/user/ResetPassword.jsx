import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { clearAuthError, resetPassword } from "../../actions/userActions";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

export default function ResetPassword() {

    const navigate = useNavigate();
    const { isAuthenticated, error } = useSelector(state => state.authState)
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const dispatch = useDispatch()
    const { token } = useParams()
    const submitHandler = (e) => {
        e.preventDefault()
        const formData = new FormData()
        formData.append('password', password)
        formData.append('confirmPassword', confirmPassword)
        dispatch(resetPassword(formData, token))
    }

    useEffect(() => {
        if (isAuthenticated) {
            toast('Password reset successfully', {
                type: 'success'
            })
            navigate('/')
        }
        if (error) {
            toast(error, {
                type: 'error',
                onOpen: () => {
                    dispatch(clearAuthError)
                }
            })
            return
        }
    }, [isAuthenticated, error, dispatch, navigate])

    return (
        <div className="row justify-content-center wrapper">
            <div className="col-12 col-md-8 col-lg-5">
                <form onSubmit={submitHandler} className="shadow-lg p-4 rounded bg-white">
                    <h1 className="mb-4 h3 text-center">New Password</h1>

                    <div className="mb-3">
                        <label htmlFor="password_field" className="form-label">Password</label>
                        <input onChange={(e) => setPassword(e.target.value)} type="password" id="password_field"
                            className="form-control" value={password} required />
                    </div>

                    <div className="mb-4">
                        <label htmlFor="confirm_password_field" className="form-label">Confirm Password</label>
                        <input onChange={(e) => setConfirmPassword(e.target.value)} type="password"
                            id="confirm_password_field" className="form-control" value={confirmPassword} required />
                    </div>

                    <div className="d-grid">
                        <button id="new_password_button" type="submit" className="btn btn-block py-3">
                            Set Password
                        </button>
                    </div>
                </form>
            </div>
        </div>

    )

}