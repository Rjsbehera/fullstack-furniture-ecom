const categoryModel = require("../../model/categoyModel")
const subcategoryModel = require("../../model/subCategoryModel")
const subSubCategoryModel = require("../../model/subSubCategoryModel")


let subSubCategoryController = {
    create: async (req, res) => {
        let insertObj = { ...req.body }

        try {

            let checkSubSubCategory = await subSubCategoryModel.findOne({ name: insertObj.name })
            if (checkSubSubCategory) {
                //error
                return res.send({
                    status: false,
                    error: {
                        'name': "sub sub category name already exist..."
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
            let subsubcategory = await subSubCategoryModel(insertObj)
            let insertRes = await subsubcategory.save()
            res.send(
                {
                    status: true,
                    message: "Sub Sub Category Added",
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
        let path = process.env.SUBSUBCATEGORYPATH
        let data = await subSubCategoryModel.find().populate("parent", "name").populate("subcategory", "name")
        res.send({
            status: true,
            msg: "sub-subcategory view",
            path,
            data
        })
    },
    updateDetails: async (req, res) => {
        let { id } = req.params
        let path = process.env.SUBSUBCATEGORYPATH
        let data = await subSubCategoryModel.findOne({ _id: id }).populate("parent", "name").populate("subcategory", "name")
        res.send({
            status: true,
            path,
            data
        })
    },
    delete: async (req, res) => {
        let { ids } = req.body
        delRes = await subSubCategoryModel.deleteMany({ _id: ids })
        res.send({
            status: true,
            msg: "Deleted Sub Sub-Category",
            delRes
        })
    },
    changeStatus: async (req, res) => {
        let { ids } = req.body
        let oldStatus = await subSubCategoryModel.find({ _id: ids })
        for (let obj of oldStatus) {
            await subSubCategoryModel.updateOne(
                { _id: obj._id },
                {
                    $set: {
                        status: !obj.status,
                    },
                },
            )
        }
        res.send(
            {
                status: true,
                msg: "sub sub-category update",
                oldStatus
            }
        )
    },
    update: async (req, res) => {
        let { id } = req.params
        let updateData = { ...req.body }
        if (req.file) {
            updateData.image = req.file.filename
        }
        let updateRes = await subSubCategoryModel.updateOne(
            {
                _id: id
            },
            {
                $set: updateData
            }
        )
        res.send(
            {
                status: true,
                msg: "category update",
                updateRes
            }
        )
    },
    parent: async (req, res) => {
        let data = await categoryModel.find({ status: true }).select('name')

        res.send({
            status: true,
            data
        })
    },
    subcategory: async (req, res) => {
        let { parentId } = req.params
        let data = await subcategoryModel.find({ status: true, parent: parentId }).select('name')

        res.send({
            status: true,
            data
        })
    }
}
module.exports = subSubCategoryController