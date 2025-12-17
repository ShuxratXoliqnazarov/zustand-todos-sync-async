import axios from 'axios'
import { create } from 'zustand'

export const useAsyncStore = create((set, get) => ({
	data: [],
	getData: async () => {
		try {
			let { data } = await axios.get(
				'https://to-dos-api.softclub.tj/api/categories'
			)

			set({ data: data.data })
		} catch (error) {
			console.log(error)
		}
	},

	deleteUser: async id => {
		try {
			await axios.delete(
				`https://to-dos-api.softclub.tj/api/categories?id=${id}`
			)
			get().getData()
		} catch (error) {
			console.log(error)
		}
	},

	addUser: async newUser => {
		try {
			await axios.post('https://to-dos-api.softclub.tj/api/categories', newUser)
			get().getData()
		} catch (error) {
			console.log(error)
		}
	},

	editUser: async upd => {
		try {
			await axios.put('https://to-dos-api.softclub.tj/api/categories', upd)
			get().getData()
		} catch (error) {
			console.log(error)
		}
	},
}))
