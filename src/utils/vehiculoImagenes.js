// src/utils/vehiculoImagenes.js

export const IMAGENES_VEHICULOS = {
  6: 'https://res.cloudinary.com/djsjhiene/image/upload/v1761627924/Chevrolete_onix_uyrn2o.avif',
  10: 'https://res.cloudinary.com/djsjhiene/image/upload/v1761628024/Ford-EcoSport_k6tbgt.avif',
  11: 'https://res.cloudinary.com/djsjhiene/image/upload/v1761628173/Mazda_cx5_ek0vwa.jpg',
  15: 'https://res.cloudinary.com/djsjhiene/image/upload/v1761628264/Volkswagen_Golf_e5czoa.jpg',
  16: 'https://res.cloudinary.com/djsjhiene/image/upload/v1761628395/Renault-Duster_fkzl95.webp',
  17: 'https://res.cloudinary.com/djsjhiene/image/upload/v1761628547/TOYOTA_RAV4_sw6xaj.webp',
  18: 'https://res.cloudinary.com/djsjhiene/image/upload/v1761628654/honda-HR-V_oa81el.jpg',
  20: 'https://res.cloudinary.com/djsjhiene/image/upload/v1761628724/Miniaturas-Kicks_jae7g9.jpg',
  21: 'https://res.cloudinary.com/djsjhiene/image/upload/v1761629189/Hyundai_Accent_po29kk.jpg',
  22: 'https://res.cloudinary.com/djsjhiene/image/upload/v1761629486/kia_rio_ws2e81.webp'
};

// export const PLACEHOLDER_IMG = 'https://i.pinimg.com/736x/eb/21/8f/eb218ff389898aae7ae7b28894860ec5.jpg';
export const PLACEHOLDER_IMG = 'https://www.shutterstock.com/image-illustration/3d-rendering-brandless-generic-silver-260nw-117299347.jpg';
export const obtenerImagenVehiculo = (idVehiculo) => {
  return IMAGENES_VEHICULOS[idVehiculo] || PLACEHOLDER_IMG;
};