const express = require("express")
const CaseRouter = express.Router()
const authMiddleware = require("../Middleware/Token")
const {createCase,getCases,updateCase,deleteCase}=require('../Controller/caseController')

CaseRouter.post('/',authMiddleware,createCase)
CaseRouter.get('/',authMiddleware,getCases)
CaseRouter.patch('/:id',authMiddleware,updateCase)
CaseRouter.delete('/:id',authMiddleware,deleteCase)

module.exports=CaseRouter