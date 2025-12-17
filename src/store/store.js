import { create } from 'zustand'

export const useSyncStore = create((set, get) => ({
	data: [
		{
			id: 1,
			name: 'Ali',
			status: true,
		},
		{
			id: 2,
			name: 'Abu',
			status: false,
		},
		{
			id: 3,
			name: 'Baxa',
			status: true,
		},
	],
	deleteUser: id => set(state => ({ data: state.data.filter(el => el.id != id) })),
	addUser: newUser => set(state => ({ data: [...state.data, newUser] })),
	check: id =>
		set(state => ({
			data: state.data.map(el =>
				el.id == id ? { ...el, status: !el.status } : el
			),
		})),
	editUser: upd =>
		set(state => ({ data: state.data.map(el => (el.id == upd.id ? upd : el)) })),
}))
