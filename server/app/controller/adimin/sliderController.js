const sliderModel = require("../../model/sliderModel")


let sliderController={
   create: async (req, res) => {
        let insertObj = { ...req.body }

        try {

            let checkSlider = await sliderModel.findOne({ title: insertObj.title })
            if (checkSlider) {
                //error
                return res.send({
                    status: false,
                    error: {
                        'title': "Slider title already exist..."
                    }
                })
            } else {
                if (req.file) {
                    if (req.file.filename) {
                        insertObj['image'] = req.file.filename
                    }
                }
            }
            // console.log(insertObj)
            let Slider = await sliderModel(insertObj)
            let insertRes = await Slider.save()
            res.send(
                {
                    status: true,
                    message: "Slider Added",
                    insertRes
                }
            )

        } catch (err) {
            let error = {}
            for (let key in err.errors) {
                error[key] = err.errors[key].message
                // console.log(err)
            }
            res.send({
                status: false,
                error
            })
        }
    },
     view: async (req, res) => {
       let path = process.env.SLIDERSPATH
        let data = await sliderModel.find()

        res.send({
            status: true,
            path,
            data
        })
    },
updateDetails:(req,res)=>{
    res.send(
        {
            status:true,
            msg:"update slider details"
        }
    )
},
    update:(req,res)=>{
    res.send(
        {
            status:true,
            msg:"update slider"
        }
    )
},
    delete:(req,res)=>{
    res.send(
        {
            status:true,
            msg:"delete slider"
        }
    )
},
changeStatus:(req,res)=>{
    res.send(
        {
            status:true,
            msg:"changed slider status"
        }
    )
}

}
module.exports=sliderController


// we can also write like this
// let sliderCreate=(req,res)=>{
//     res.send(
//         {
//             status:true,
//             msg:"create slider"
//         }
//     )
// }

// let sliderView=(req,res)=>{
//     res.send(
//         {
//             status:true,
//             msg:"view slider"
//         }
//     )
// }

// let sliderDelete=(req,res)=>{
//     res.send(
//         {
//             status:true,
//             msg:"delete slider"
//         }
//     )
// }

// let sliderUpdate=(req,res)=>{
//     res.send(
//         {
//             status:true,
//             msg:"update slider"
//         }
//     )
// }

// module.exports={sliderCreate,sliderView,sliderDelete,sliderUpdate}