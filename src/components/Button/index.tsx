import { Button } from '../ui/button'

export default function SubmitFormBtn({ disabled }: { disabled: boolean}) {
	return (
		<Button
			disabled={disabled}
			type='submit'
			className='hover:cursor-pointer'
		>
			Submit
		</Button>
	)
}
