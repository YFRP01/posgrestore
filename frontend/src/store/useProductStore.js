import {create} from 'zustand'
import axios from 'axios'
import toast from "react-hot-toast"

const BASE_URL = "http://localhost:3000/api"

export const useProductStore = create((set, get) => ({
    //product states
    products: [],
    loading: false,
    error: null,
    //form state
    formDate: {
        "name": "",
        "price": "",
        "image": ""
    },
    setFormData: (formData) => set({formData}),
    resetForm: () => set({formData: { name: "", price: "", image: ""}}),
    addProduct: async (e) =>{
        set({loading: true})
        e.preventDefault();
        try {
            const { formData, resetForm, fetchProducts } = get()
            const response = await axios.post(`${BASE_URL}/products`, formData);
            // set((prev) => ({products: [...prev.products, response.data.data]}))
            await fetchProducts()
            resetForm()
            toast.success("Product added successfully")

        } catch (err) {
            set({error: err.message})
            toast.error("Creation failed")
        }
        finally{
            set({loading: false})
        }
    },
    fetchProducts: async () =>{
        set({loading: true, error: null})
        try{
            const response = await axios.get(`${BASE_URL}/products`)
            set({products: response.data.data, error: null})
        }catch(err){
            if(err.status === 429){
                set({error: "Rate limit exceeded", products: []})
            }
            else set({error: err.message, products: []})
            // set({error: err.message, loading: false})
        }
        finally{
            set({loading: false});
        }
    },
    deleteProduct: async (id) => {
        set({loading: true})
        try {
            await axios.delete(`${BASE_URL}/products/${id}`);
            set((prev) => ({products: prev.products.filter(prod => prod.id !== id)}));
            toast.success("Product deleted successfully")
        } catch (err) {
            set({error: err.message})
            toast.error(err.message)
        }
        finally{
            set({loading: false})
        }
    }
}))

