const categoryModel = require("../../model/categoyModel")
const colorModel = require("../../model/colorModel")
const materialModel = require("../../model/materialModel")
const productModel = require("../../model/productModel")
const subcategoryModel = require("../../model/subCategoryModel")
const subSubCategoryModel = require("../../model/subSubCategoryModel")


let productController = {
    create: async (req, res) => {
        try {
            let insertObj = { ...req.body }

            if (insertObj['materials[]'] && !insertObj.materials) {
                insertObj.materials = insertObj['materials[]']
            }
            if (insertObj['colors[]'] && !insertObj.colors) {
                insertObj.colors = insertObj['colors[]']
            }
            delete insertObj['materials[]']
            delete insertObj['colors[]']

            const asArray = (val) => {
                if (val == null || val === '') return []
                return (Array.isArray(val) ? val : [val]).filter(Boolean)
            }
            insertObj.materials = asArray(insertObj.materials)
            insertObj.colors = asArray(insertObj.colors)

            ;['parent', 'subcategory', 'subsubcategory', 'producttype', 'bestselling', 'actualprice', 'salesprice', 'stocks', 'order', 'description'].forEach((key) => {
                if (insertObj[key] === '' || insertObj[key] == null) {
                    delete insertObj[key]
                }
            })

            if (insertObj.bestselling === 'true') insertObj.bestselling = true
            if (insertObj.bestselling === 'false') insertObj.bestselling = false

            if (req.files?.image) {
                insertObj.image = req.files.image[0].filename
            }
            if (req.files?.backimage) {
                insertObj.backimage = req.files.backimage[0].filename
            }
            if (req.files?.gallery) {
                insertObj.gallery = req.files.gallery.map((obj) => obj.filename)
            }

            let checkproduct = await productModel.findOne({ name: insertObj.name })
            if (checkproduct) {
                return res.send({
                    status: false,
                    error: {
                        name: "Product name already exist..."
                    }
                })
            }

            let productRes = await productModel(insertObj)
            let insertRes = await productRes.save()
            res.send({
                status: true,
                message: "Product Added",
                insertRes
            })
        } catch (err) {
            let error = {}
            if (err.errors) {
                for (let key in err.errors) {
                    error[key] = err.errors[key].message
                }
            } else if (err.name === 'CastError') {
                error[err.path || 'name'] = `Invalid value for ${err.path}`
            } else {
                error.name = err.message || 'Unable to add product'
            }
            res.send({
                status: false,
                error
            })
        }
    },
    view: async (req, res) => {
        let path = process.env.PRODUCTSPATH
        let data = await productModel.find().populate("parent", "name").populate("subcategory", "name").populate("subsubcategory", "name").populate("materials", "name").populate("colors", "name code")
        // let products={path,data}
        res.send({
            status: true,
            // products,
            path,
            data
        })
    },
    updateDetails: async (req, res) => {
        let { id } = req.params
        let path = process.env.PRODUCTSPATH
        let data = await productModel.findOne({ _id: id }).populate("parent", "name").populate("subcategory", "name").populate("subsubcategory", "name").populate("materials", "name").populate("colors", "name code")
        res.send({
            status: true,
            path,
            data
        })
    },
    delete: async (req, res) => {
        let { ids } = req.body
        delRes = await productModel.deleteMany({ _id: ids })
        res.send({
            status: true,
            msg: "Deleted Product",
            delRes
        })
    },
    changeStatus: async (req, res) => {
        let { ids } = req.body
        let oldStatus = await productModel.find({ _id: ids })
        for (let obj of oldStatus) {
            await productModel.updateOne(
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
                msg: "updated product status",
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
        let updateRes = await productModel.updateOne(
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
    },
    subsubcategory: async (req, res) => {
        let { subcatId } = req.params
        let data = await subSubCategoryModel.find({ status: true, subcategory: subcatId }).select('name')

        res.send({
            status: true,
            data
        })
    },
    material: async (req, res) => {
        let data = await materialModel.find({ status: true }).select('name')

        res.send({
            status: true,
            data
        })
    },
    color: async (req, res) => {
        let data = await colorModel.find({ status: true }).select('name')

        res.send({
            status: true,
            data
        })
    },
}
module.exports = productController