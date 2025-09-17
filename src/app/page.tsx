'use client'
import { useState } from 'react'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Form, FormField } from '@/components/ui/form'
import { handleFormSubmit } from '@/lib/serverActions'
import { toast } from 'sonner'

const zodSchema = z.object({
  name: z.string().min(3, {
    message: 'Name should be at least 3 characters'
  }).max(30, {
    message: 'Name shouldn`t be longer than 30 characters'
  }),
  age: z.number().positive().min(1).max(99),
  sex: z.string().optional()
})

type TZodSchema = z.infer<typeof zodSchema>

export default function Content({ url }: { url: string }) {
  const [inputValue, setInputValue] = useState<null | string>(null)

  const formHook = useForm<TZodSchema>({
    resolver: zodResolver(zodSchema),
  })

  const {
    getValues,
    register,
    reset,
    trigger: triggerZodValidation
  } = formHook

  // const doRequest = await fetch(url, {
  //   method: 'POST',
  //   headers: {
  //     'Content-Type': 'application/json'
  //   },
  //   body: JSON.stringify({
  //     someValueToCheck: inputValue
  //   })
  // })

  return (
    <div className="min-h-screen p-20 flex justify-center items-center">
      <main className='w-[300px]'>
        <Form {...formHook}>
          <form action={async(data: FormData) => {
            const resultOfCHeck = await triggerZodValidation()

            if (!resultOfCHeck) {
              toast('Error in form validation')
              return
            }

            await handleFormSubmit(data)
          }}>

            <FormField 
              {...{
                control: formHook.control,
                render: () => 
              }}
            />
          </form>
        </Form>
        <button></button>
      </main>
    </div>
  );
}
