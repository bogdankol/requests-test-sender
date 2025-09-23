import {
	Select,
	SelectContent,
	SelectGroup,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@/components/ui/select'

export default function CustomSelect({ options }: { options: string[] }) {
	return (
		<Select>
			<SelectTrigger
				className='w-full h-10  rounded-md px-3 data-[state=open]:ring-2 data-[state=open]:ring-yellow-400'
			>
				<SelectValue placeholder='Select your sex' />
			</SelectTrigger>

			<SelectContent className='bg-blue-100 rounded-md'>
				<SelectGroup>
					{options.map(item => (
						<SelectItem
							key={item}
							value={item}
							className='cursor-pointer data-[highlighted]:border data-[highlighted]:border-yellow-400 data-[highlighted]:bg-blue-200'
						>
							{`${item[0].toUpperCase()}${item.slice(1)}`}
						</SelectItem>
					))}
				</SelectGroup>
			</SelectContent>
		</Select>
	)
}
