# PlaneScope

An interactive plane stress and strain rosette calculator for EMT 5203. Open index.html in a modern browser. The HTML includes the styles, solver and SVG drawings and runs offline. No build or account is needed.

## Using the diagrams

Enter stresses in MPa or select a rosette and enter three gauge readings in microstrain. Use the angle box, slider or orange point to select a plane. The σ₁ button sets shear to zero. The +τ max button chooses the positive maximum in-plane shear. Green arrows show normal stress and orange arrows show shear. The opposite faces carry equal and opposite tractions.

## Stress transformation

Tension is positive. The normal n is at angle θ counterclockwise from x. The tangent t is 90° counterclockwise from n. Positive τxy acts towards +y on the positive x face. Compute traction by multiplying the symmetric stress tensor by n. Projecting it onto n and t gives the following double-angle expressions.

    m = (σx + σy)/2          d = (σx − σy)/2
    R = √(d² + τxy²)         σ₁,₂ = m ± R
    θ₁ = atan2(τxy,d)/2      θ₂ = θ₁ + 90°
    σn = m + d cos(2θ) + τxy sin(2θ)
    σt = 2m − σn
    τnt = τxy cos(2θ) − d sin(2θ)

The circle centre is (m,0). The maximum in-plane shear is R at θ₁ − 45°. Because positive shear plots upwards, an increase in θ gives a clockwise rotation of twice that angle. The normal directions repeat after 180°. If R vanishes, every direction is principal. Only in-plane principal values are reported.

## Rosette reconstruction

Assume small strains, perfect gauge alignment and uniform strain across the gauges. A gauge at α reads εx cos²α + εy sin²α + γxy sinα cosα. A, B and C follow increasing angles from x.

| Layout | εx | εy | γxy |
|---|---|---|---|
| 0°, 45°, 90° | A | C | 2B − A − C |
| 0°, 60°, 120° | A | [2(B+C) − A]/3 | 2(B−C)/√3 |

Use the same principal-value equations with εx, εy and γxy/2 because engineering shear strain is twice the tensor component. For isotropic linear elasticity under plane stress, σz, τxz and τyz vanish. Out-of-plane strain may remain. For E in GPa and strains in micro-units, the factor 1/1000 converts the product to MPa.

    K = E / [1000(1 − ν²)]
    σx = K(εx + νεy)       σy = K(εy + νεx)
    τxy = K(1 − ν)γxy / 2

E must be positive and −1 < ν < 0.5. Stress and strain share principal axes under these assumptions.

## Reproducing the checks

Open Validation to see the arithmetic, reference values, computed values and absolute differences assessed against a tolerance of 0.00001 in each displayed unit. Select Explore case to load the inputs. The following principal stresses are in MPa.

| Case | Inputs in display order | Hand σ₁, σ₂ | Solver σ₁, σ₂ |
|---|---|---|---|
| Combined | 70, 10, 40 MPa at 45° | 90, −10 | 90, −10 |
| Pure shear | 0, 0, −32 MPa at −45° | 32, −32 | 32, −32 |
| Rectangular | 450, 200, −50 µε with 192 GPa and ν = 0.2 | 88, 8 | 88, 8 |
| Delta | 100, 250, −50 µε with 120 GPa and ν = 0.25 | 32.627688, −0.627688 | 32.627688, −0.627688 |

Run `node verify.cjs` from this directory for 34 comparisons, 361 rotations using direct vector projections, 722 synthetic gauge sets and a repeated eigenvalue test. The test reads the solver from index.html. No packages are needed.

## Deployment

Keep index.html at the root of the public repository with README.md and verify.cjs. Publish the root of the main branch through GitHub Pages. Check both calculators and the Validation tab at the published address.
