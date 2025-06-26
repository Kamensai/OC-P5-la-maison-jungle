import monstera from '../assets/monstera.jpg'
import lyrata from '../assets/lyrata.jpg'
import pothos from '../assets/pothos.jpg'
import succulent from '../assets/succulent.jpg'
import olivier from '../assets/olivier.jpg'
import basil from '../assets/basil.jpg'
import mint from '../assets/mint.jpg'
import calathea from '../assets/calathea.jpg'
import cactus from '../assets/cactus.jpg'

export const plantList = [
	{
		name: 'monstera',
		category: 'classique',
		id: '1ed',
        isBestSale: true,
        water: 2,
        light: 3,
        cover: monstera,
		price: 15
	},
	{
		name: 'ficus lyrata',
		category: 'classique',
		id: '2ab',
        isBestSale: false,
        water: 2,
        light: 3,
        cover: lyrata,
		price: 8
	},
	{
		name: 'pothos argenté',
		category: 'classique',
		id: '3sd',
        isBestSale: false,
        isSpecialOffer: true,
        water: 2,
        light: 3,
        cover: pothos,
		price: 18
	},
	{
		name: 'yucca',
		category: 'classique',
		id: '4kk',
        isBestSale: false,
        water: 2,
        light: 3,
        cover: monstera,
		price: 10
	},
	{
		name: 'olivier',
		category: 'extérieur',
		id: '5pl',
        isBestSale: false,
        water: 2,
        light: 3,
        cover: olivier,
		price: 12
	},
	{
		name: 'géranium',
		category: 'extérieur',
		id: 'h54g',
        isBestSale: false,
        water: 1,
        light: 2,
        cover: calathea,
		price: 22
	},
	{
		name: 'basilique',
		category: 'extérieur',
		id: '7ie',
        isBestSale: true,
        water: 1,
        light: 3,
        cover: basil,
		price: 6
	},
	{
		name: 'cactus',
		category: 'plante grasse',
		id: '8fp',
        isBestSale: false,
        water: 3,
        light: 1,
        cover: cactus,
		price: 13
	},
	{
		name: 'aloe',
		category: 'plante grasse',
		id: '9vn',
		light: 2,
		water: 1,
		cover: succulent,
		price: 20
	},

	{
		name: 'menthe',
		category: 'extérieur',
		id: '6uo',
		light: 2,
		water: 2,
		cover: mint,
		price: 5
	}
]