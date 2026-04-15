按照 [Spec Kit 官方示例](https://github.github.com/spec-kit/quickstart.html#detailed-example-building-taskify)中的步骤，逐步操作，最终实现一个任务管理应用。

每一步命令产生的更改如下：

1. `/speckit.constitution xxxxx`

    > 相关 commit：[71c856d822011f5a7790c73fe613cbeeb3b68b19](https://github.com/JaxNext/spec-kit-demo-kanban/commit/71c856d822011f5a7790c73fe613cbeeb3b68b19)

    根据用户的「xxxxx」内容，把下列文件中的模板内容替换为实际内容。
    - `.specify/memory/constitution.md`
    - `.specify/templates/plan-template.md`
    - `.specify/templates/tasks-template.md`
    - `.specify/templates/spec-template.md`

2. `/speckit.specify xxxxx`

    > 相关 commit：[8d48ef8b2dbb6bce8d17af6f53e03283d354bbc1](https://github.com/JaxNext/spec-kit-demo-kanban/commit/8d48ef8b2dbb6bce8d17af6f53e03283d354bbc1)

    - 新建并切换到 `001-create-taskify` 分支
    - 新增 `specs/001-create-taskify/checklists/requirements.md` 文件
    - 新增 `specs/001-create-taskify/spec.md` 文件

3. `/speckit.clarify xxxx` 对细节进行进一步澄清

    > 相关 commit：[15a1fc92b97f2cf78cb546ab1b0a4674ec1de30e](https://github.com/JaxNext/spec-kit-demo-kanban/commit/15a1fc92b97f2cf78cb546ab1b0a4674ec1de30e)、[b25f3f502f96766959ae1203cbfcabc03466a3b8](https://github.com/JaxNext/spec-kit-demo-kanban/commit/b25f3f502f96766959ae1203cbfcabc03466a3b8)

    - 调整 `spec.md` 内容

4. `/speckit.plan xxxx`

    > 相关 commit：[0a9ce5f8a4a37767d97ef37d248e9fcd7cc51578](https://github.com/JaxNext/spec-kit-demo-kanban/commit/0a9ce5f8a4a37767d97ef37d248e9fcd7cc51578)

    - 创建 `specs/001-create-taskify/research.md` 文件
    - 创建 `specs/001-create-taskify/data-model.md` 文件
    - 创建 `specs/001-create-taskify/contracts/api-v1.md` 文件
    - 创建 `specs/001-create-taskify/plan.md` 文件
    - 创建 `specs/001-create-taskify/quickstart.md` 文件

5. `/speckit.checklist`

    > 相关 commit：[a53bb9eacd6f307208d7598b60e7c2985af6ce23](https://github.com/JaxNext/spec-kit-demo-kanban/commit/a53bb9eacd6f307208d7598b60e7c2985af6ce23)

    - 创建 `specs/001-create-taskify/checklists/security-sync.md` 文件
    - 如果 checklist 里有不满足要求的细节，则需要反复 `/speckit.clarify xxx` 修改相关文件，直到所有 check 通过


6. `/speckit.tasks` 

    > 相关 commit：[24981606dc789947da34b37d916de0c3448b883b](https://github.com/JaxNext/spec-kit-demo-kanban/commit/24981606dc789947da34b37d916de0c3448b883b)

    - 创建 `specs/001-create-taskify/tasks.md` 文件

7. `/speckit.analyze` 校验任务

    > 相关 commit：[92d908c4cfbd9a1418c86f271cadc71e65bfaefa](https://github.com/JaxNext/spec-kit-demo-kanban/commit/92d908c4cfbd9a1418c86f271cadc71e65bfaefa)

    - 生成[分析报告](https://github.com/JaxNext/spec-kit-demo-kanban/commit/92d908c4cfbd9a1418c86f271cadc71e65bfaefa#diff-71239629a2cc050b94a2ae5f8dce65c55f4c070f1978b33c519d40598dc934bb)（不是自动生成的，需要从对话中手动保存下来）
    - 如果报告中有影响比较大的细节，需要反复 `/speckit.clarify xxx`，直到所有任务符合要求。

8. `/speckit.implement` 实现代码

    > 相关 commit：[6ad6a23a0afb737e91aca195157f96d0574a31fc](https://github.com/JaxNext/spec-kit-demo-kanban/commit/6ad6a23a0afb737e91aca195157f96d0574a31fc)


    

    