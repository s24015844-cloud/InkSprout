import {useDispatch, useSelector} from "react-redux";
import {useEffect, useState} from "react";
import {clearAuthError, updateProfile} from "../../actions/userActions";
import {toast} from "react-toastify";
import {clearUpdateUser} from "../../slices/authSlice";

export default function UpdateProfile() {

    const {isUpdated, user, error} = useSelector(state => state.authState)
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [avatar, setAvatar] = useState('')
    const [avatarPreview, setAvatarPreview] = useState('/images/default_avatar.jpg')
    const dispatch = useDispatch()

    const onChangeAvatar = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        // Content Validation (Magic Numbers / File Signatures)
        const reader = new FileReader();
        reader.onloadend = (event) => {
            // Read the first 4 bytes of the file
            const arr = new Uint8Array(event.target.result).subarray(0, 4);
            let header = '';
            for (let i = 0; i < arr.length; i++) {
                header += arr[i].toString(16);
            }

            // if (!(header.startsWith('89504e47') || // PNG signature: 89504e47
            //     header.startsWith('ffd8ff') ||   // JPEG/JPG signatures start with: ffd8ff
            //     header.startsWith('52494646'))    // WEBP signatures start with: 52494646
            // ) {
            //     toast.error('Please upload a valid image file (JPEG, PNG, or WEBP).');
            //     e.target.value = ''; // Reset input
            //     return;
            // }

            // If valid, generate preview and update state
            const previewReader = new FileReader();
            previewReader.onload = () => {
                if (previewReader.readyState === 2) {
                    setAvatarPreview(previewReader.result);
                    setAvatar(file);
                }
            };
            previewReader.readAsDataURL(file);
        };

        // Read the file as an ArrayBuffer to inspect binary headers
        reader.readAsArrayBuffer(file);
    };

    const submitHandler = (e) => {
        e.preventDefault()
        const formData = new FormData()
        formData.append('name', name)
        formData.append('email', email)
        formData.append('avatar', avatar)
        formData.append('avatarPreview', avatarPreview)
        dispatch(updateProfile(formData))
    }

    useEffect(() => {
        if (user) {
            setName(user.name)
            setEmail(user.email)
            if (user.avatar) {
                setAvatarPreview(user.avatar)
            }
        }
        if (isUpdated) {
            toast('Profile updated successfully.', {
                type: 'success',
                onOpen: () => dispatch(clearUpdateUser())
            })
            return
        }
        if (error) {
            toast(error, {
                type: 'error',
                onOpen: () => dispatch(clearAuthError)
            })

        }
    }, [user, isUpdated, dispatch, error])

    return (
        <div
            className="min-h-screen  text-slate-100 flex items-center justify-center p-4 sm:p-6 selection:bg-indigo-500 selection:text-white">
            <div className="w-full max-w-md">
                <div
                    className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 sm:p-8 backdrop-blur-md shadow-2xl">
                    <div className="mb-6 text-center">
                        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-indigo-400 mb-2">
                            Update Profile
                        </h1>
                        <p className="text-sm text-slate-400">
                            Update your account info and public avatar
                        </p>
                    </div>

                    <form onSubmit={submitHandler} className="space-y-5" encType="multipart/form-data">
                        <div>
                            <label
                                htmlFor="name_field"
                                className="block text-sm font-medium text-slate-300 mb-2"
                            >
                                Full Name
                            </label>
                            <input
                                type="text"
                                id="name_field"
                                name="name"
                                onChange={(e) => setName(e.target.value)}
                                value={name}
                                placeholder="Your Name"
                                className="w-full bg-slate-950/80 border border-slate-800 rounded-lg px-4 py-2.5 text-sm text-slate-400 placeholder-slate-500/50 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
                                required
                            />
                        </div>

                        <div>
                            <label
                                htmlFor="email_field"
                                className="block text-sm font-medium text-slate-300 mb-2"
                            >
                                Email Address
                            </label>
                            <input
                                type="email"
                                id="email_field"
                                name="email"
                                onChange={(e) => setEmail(e.target.value)}
                                value={email}
                                placeholder="name@example.com"
                                className="w-full bg-slate-950/80 border border-slate-800 rounded-lg px-4 py-2.5 text-sm text-slate-400 placeholder-slate-500/50 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
                                required
                            />
                        </div>

                        <div className="pt-2">
                            <label className="block text-sm font-medium text-slate-300 mb-2">
                                Avatar
                            </label>
                            <div
                                className="flex items-center gap-4 bg-slate-950/40 p-3 rounded-lg border border-slate-800/80">
                                <div className="relative flex-shrink-0">
                                    <img
                                        src={avatarPreview}
                                        className="w-14 h-14 rounded-full object-cover border-2 border-indigo-500/50 shadow-md"
                                        alt="Avatar Preview"
                                    />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <input
                                        type="file"
                                        name="avatar"
                                        id="customFile"
                                        onChange={onChangeAvatar}
                                        accept="image/*"
                                        className="block w-full text-xs text-slate-400 file:mr-3 file:py-2 file:px-3 file:rounded-md file:border-0 file:text-xs file:font-semibold file:bg-slate-800 file:text-indigo-300 hover:file:bg-slate-700 file:cursor-pointer cursor-pointer"
                                    />
                                </div>
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 text-white font-medium text-sm rounded-lg shadow-lg shadow-indigo-600/20 transition-all duration-200 mt-2"
                        >
                            Save Changes
                        </button>
                    </form>
                </div>
            </div>
        </div>
    )


}