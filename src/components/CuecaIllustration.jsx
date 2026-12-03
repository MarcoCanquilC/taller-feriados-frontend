import './CuecaIllustration.css'

function CuecaIllustration() {
  return (
    <div className="cueca" role="img" aria-label="Ilustración de una pareja bailando cueca con pañuelos, poncho y vestido, frente a la cordillera de Chile">
      <div className="cueca-art" aria-hidden="true">
        <div className="cueca-mountains" />
        <div className="cueca-bunting">
          <i /><i /><i /><i /><i /><i /><i /><i /><i />
        </div>
        <div className="cueca-ground" />
        <div className="cueca-dancer cueca-huaso">
          <span className="cueca-leg cueca-leg-left" />
          <span className="cueca-leg cueca-leg-right" />
          <span className="cueca-arm cueca-arm-low" />
          <span className="cueca-body" />
          <span className="cueca-head" />
          <span className="cueca-hat" />
          <span className="cueca-arm cueca-arm-raised" />
          <span className="cueca-handkerchief" />
        </div>
        <div className="cueca-dancer cueca-china">
          <span className="cueca-leg cueca-leg-left" />
          <span className="cueca-leg cueca-leg-right" />
          <span className="cueca-hair" />
          <span className="cueca-head" />
          <span className="cueca-arm cueca-arm-low" />
          <span className="cueca-body" />
          <span className="cueca-skirt" />
          <span className="cueca-flower" />
          <span className="cueca-arm cueca-arm-raised" />
          <span className="cueca-handkerchief" />
        </div>
      </div>
    </div>
  )
}

export default CuecaIllustration
