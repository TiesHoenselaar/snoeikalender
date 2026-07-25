const API_URL = import.meta.env.VITE_GOOGLE_SHEETS_API_URL

export async function getSheet(sheet:string){

  const response = await fetch(
    `${API_URL}?sheet=${sheet}`
  )

  return response.json()

}

export async function addRow(
 sheet:string,
 data:any
){

 return fetch(
  API_URL,
  {
    method:"POST",
    body:JSON.stringify({
      sheet,
      action:"add",
      ...data
    })
  }
 )

}

export async function updateRow(
  sheet:string,
  data:any
){

  return fetch(
    API_URL,
    {
      method:"POST",
      body:JSON.stringify({
        sheet,
        action:"update",
        ...data
      })
    }
  )

}

export async function deleteRow(
 sheet:string,
 id:string
){

 return fetch(
  API_URL,
  {
    method:"POST",
    body:JSON.stringify({
      sheet,
      action:"delete",
      id
    })
  }
 )

}