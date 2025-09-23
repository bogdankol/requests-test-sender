export async function handleFormSubmit(data: {
    name: string;
    age: number;
    sex?: string | undefined;
}) {

  await new Promise(res => { setTimeout(res, 500)})
  // const url = process.env.NEXT_PUBLIC_RECEIVER_URL_REMOTE

  // if(!url) {
  //   throw Error('No receiver url provided')
  // }
  // try {
  //   const res = await fetch(url, {
  //     method: 'POST',
  //     headers: {
  //       'Content-Type': 'application/json'
  //     },
  //     body: JSON.stringify({
  //       someValueToCheck: data
  //     })
  //   })
  //   const result = await res.json()
  //   return result
  // } catch(err: unknown) {
  //   console.log({err})
  //   return 
  // }

  return true
}