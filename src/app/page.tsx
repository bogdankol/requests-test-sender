'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { Resolver, useForm } from 'react-hook-form'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { handleFormSubmit } from '@/lib/serverActions'
import { toast, Toaster } from 'sonner'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import CustomSelect from '@/components/Select'
import options from './data.json'
import SubmitFormBtn from '@/components/Button'
import { zodSchema, TZodSchema } from '@/lib/validations'
import { useTransition } from 'react'


export default function Content({ url }: { url: string }) {
  const formHook = useForm<TZodSchema>({
    resolver: zodResolver(zodSchema) as Resolver<TZodSchema>,
    defaultValues: {
      age: 0,
      name: '',
      sex: ''
    }
  })

  const {
    getValues,
    reset,
    trigger: triggerZodValidation
  } = formHook

  const [isPending, startTransition] = useTransition()

  return (
    <div className="min-h-screen p-20 flex justify-center items-center">
      <Toaster closeButton duration={3000} gap={500} position='top-center' />
      <main className='w-[300px]'>
        <Form {...formHook}>
          <form  className='space-y-5' action={async() =>startTransition(async () => {
            const resultOfCHeck = await triggerZodValidation()

            if (!resultOfCHeck) {
              toast('Error in form validation', {
                action: <button>Press me!</button>,
                className: 'w-[200px] h-[150px] flex',
                description: 'desvription'
              })
              return
            }

            const values = getValues()
            const result = await handleFormSubmit(values)
            if(result) {
              console.log({result})
              toast.success('All good')
              reset()
            } else {
              toast.error('Error occurred')
            }
            })}>

            <FormField
              {...{
                render: ({field}) => (
                  <FormItem>
                    <FormLabel>Your name</FormLabel>
                    <FormControl>
                      <Input placeholder='Enter you name...' {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                ),
                name: 'name'
              }}
            />
            <FormField
              {...{
                render: ({field}) => (
                  <FormItem>
                    <FormLabel>Your age</FormLabel>
                    <FormControl>
                      <Input type='number' placeholder='Enter you age...' {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                ),
                name: 'age'
              }}
            />
            <FormField
              {...{
                render: ({field}) => (
                  <FormItem>
                    <FormLabel>Your sex</FormLabel>
                    <FormControl>
                      <CustomSelect {...field} options={options} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                ),
                name: 'sex'
              }}
            />

            <SubmitFormBtn disabled={isPending} />
          </form>
        </Form>
      </main>
    </div>
  );
}
