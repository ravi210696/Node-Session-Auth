export const successResponse=(res,msg)=>{
    const data={
        status:200,
        msg:msg
    }
    return res.status(200).json(data)
}

export const successResponseWithData=(res,msg,data)=>{
    const response={
        status:200,
        msg:msg,
        data:data
    }
    return res.status(200).json(response)
}

export const validationErrorWithData=(res,msg,data)=>{
    const response={
        status:400,
        msg:msg,
        data
    }
    return res.status(400).json(response)
}

export const  somethingResponse=(res,info)=>{
    const data={
        status:400,
       msg:'Something Went Wrong',
        info,
    }
    return res.status(400).json(data)
}

export const notFoundResponse=(res,msg)=>{
    const data={
        status:404,
        msg
    }
    return res.status(404).json(data)
}
