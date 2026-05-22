function Upload({ file, title, id, setFile }:
  { file: File | null, title: string, id: string, setFile: React.Dispatch<React.SetStateAction<File | null>> }) {

  const onFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const targetFiles: FileList | null = event.target.files
    if (targetFiles !== null)
      setFile(targetFiles[0])
  }

  return (
    <div >
      <h4>{title}</h4>
      <label htmlFor={`button${id}`} className={`upload-button${id}`}>Choose File</label>
      <input type="file" id={`button${id}`} onChange={onFileChange}></input>
      {file !== null ?
        <>
          <p>{file.name}</p>
          <p>{new Date(file.lastModified).toLocaleString()}</p>
        </>
        : <>
        <p>No File Selected</p>
        </>}
    </div>
  )
}

export default Upload;
