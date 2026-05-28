const { findMemberByAccessCode } = require('../repositories/member.repository');
const { createAccessLog } = require('../repositories/accessLog.repository');

const checkIn = async (req, res) => {
  try {
    const { access_code } = req.body;

    if (!access_code || access_code.trim() === '') {
      await createAccessLog({
        memberId: null,
        result: 'denegado'
      });

      return res.status(400).json({
        success: false,
        message: 'El código de acceso es requerido'
      });
    }

    const member = await findMemberByAccessCode(access_code.trim());

    if (!member || member.status !== 'activo') {
      await createAccessLog({
        memberId: member ? member.id : null,
        result: 'denegado'
      });

      return res.status(401).json({
        success: false,
        message: 'Acceso denegado o código inválido'
      });
    }

    const accessLog = await createAccessLog({
      memberId: member.id,
      result: 'concedido'
    });

    return res.status(200).json({
      success: true,
      message: 'Acceso concedido',
      member: {
        id: member.id,
        name: member.name
      },
      log: accessLog
    });
  } catch (error) {
    console.error('Error en check-in:', error);

    return res.status(500).json({
      success: false,
      message: 'Error interno del servidor'
    });
  }
};

module.exports = {
  checkIn
};