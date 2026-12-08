# Phase 6 — Post-MVP atelier

**Goal:** deliver the deferred Storefront consultation and 3D atelier work after MVP production go-live. This Phase is outside the MVP scope and does not change the Phase 5 release gate.

```mermaid
flowchart LR
    LIVE(["MVP production go-live"])
    API["Backend and CMS consultation workflow"]
    FORM["Storefront consultation form"]
    ASSET["Licensed Bespoke model asset"]
    PDP["PDP 3D designer"]
    HOME["Home 3D model"]
    LIST["Listing scroll scene"]
    BUDGET["KTX2 texture budget"]
    LIVE --> API --> FORM
    ASSET --> PDP --> HOME
    ASSET --> BUDGET
    PDP --> LIST
```

The Storefront Tickets 104–108 were explicitly deferred until after Phase 5. Ticket 104 also waits for the consultation Initiative to create the required Backend and CMS Tickets and establish the endpoint in the workspace API Contract. Do not start it against a guessed endpoint.

## Work breakdown

| ID            | Module          | Repo       | Work                                                                                         | Ticket                                                                    | Carry-over | Feature |
| ------------- | --------------- | ---------- | -------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- | ---------- | ------- |
| P6-CONS-SF    | Consultation    | Storefront | Build the public consultation form after the Backend API and CMS handling workflow are ready | [workspace#104](../../plan/tasks/todo/104-tailoring-consultation-form.md) |            | —       |
| P6-3D-SF-PDP  | Product viewer  | Storefront | Build the 3D fabric and style designer on the product detail page                            | [workspace#106](../../plan/tasks/todo/106-pdp-3d-designer-fabric.md)      |            | —       |
| P6-3D-SF-HOME | Home            | Storefront | Show the licensed Bespoke model in the home-page hero                                        | [workspace#105](../../plan/tasks/todo/105-home-3d-model-figure.md)        |            | —       |
| P6-3D-SF-LIST | Product listing | Storefront | Add the scroll-driven fabric scene above the product grid                                    | [workspace#107](../../plan/tasks/todo/107-listing-scroll-scene.md)        |            | —       |
| P6-3D-SF-KTX  | Assets          | Storefront | Measure KTX2 output and set the texture-size budget                                          | [workspace#108](../../plan/tasks/todo/108-ktx2-size-budget.md)            |            | —       |

## Entry conditions

- [ ] Phase 5 production go-live is approved.
- [ ] The consultation Initiative has recorded its remaining decisions and created any Backend/CMS Tickets required by Ticket 104.
- [ ] The licensed Bespoke model asset is available before implementation that depends on it.

## Exit checklist

- [ ] The consultation form uses the implemented Backend endpoint and current generated API Contract types.
- [ ] The PDP designer, home hero and listing scene meet their per-Ticket accessibility, loading, fallback and performance criteria.
- [ ] KTX2 measurements and the resulting asset budget are recorded.
- [ ] No Phase 6 work is represented as an MVP Release Gate or a prerequisite for the already approved production release.
