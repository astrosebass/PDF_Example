// Keep these lines for a best effort IntelliSense of Visual Studio 2017 and higher.
/// <reference path="./../../../Packages/Beckhoff.TwinCAT.HMI.Framework.12.762.46/runtimes/native1.12-tchmi/TcHmi.d.ts" />

(function (/** @type {globalThis.TcHmi} */ TcHmi) {
    var Functions;
    (function (/** @type {globalThis.TcHmi.Functions} */ Functions) {
        var TcHmiProject1;
        (function (TcHmiProject1) {
            function PDFMake(ConstantData) {

                function gerarRelatorioPDF() {
                    // Cria uma nova instância da jsPDF
                    const doc = new jspdf.jsPDF();

                    //const EventsHistory     = JSON.parse(jsonString);
                    const ConstData = ArrayConstData;

                    // Adiciona a data atual
                    const data = new Date().toLocaleDateString();
                    const time = new Date().toLocaleTimeString();

                    let IndexPage = 34;
                    let test1;
                    let test2;

                    for (let k = 0; k < IndexPage; k++) {

                        if (k > 0) {
                            doc.addPage();
                        }

                        // Adiciona o título do documento
                        doc.setFontSize(22);
                        doc.text(`${ConstData}`, 10, 20, { align: "left" });

                        let Event = new String;
                        let Type = new String;
                        let DateTable = new String;
                        let TimeTable = new String;
                        let XposTable = new Number;

                        doc.setFontSize(14);
                        doc.text("Events Report", 10, 30);
                        doc.setFontSize(10);
                        doc.text(`Print Date: ${data}`, 10, 40);
                        doc.text(`${time}`, 50, 40);
                        doc.text(`User:`/*UserVariable*/, 10, 50);
                        doc.text(`${ConstData}`/*UserVariable*/, 50, 50);
                        doc.text(`Group:`/*GroupVariable*/, 10, 60);
                        doc.text(`${ConstData}`/*UserVariable*/, 50, 60);

                        // Adiciona conteúdo dinâmico (exemplo)
                        doc.setFontSize(14);
                        doc.line(210, 70, 0, 70, 'F'); //(x1 widthR,y1 heightR,x2 widthL,y2 heightL,style)

                        let PageNumber = k + 1;
                        doc.setFontSize(8);
                        doc.text(`${PageNumber}`, 200, 290);

                        //Table
                        doc.line(57, 95, 57, 270, 'F');
                        doc.line(107, 95, 107, 270, 'F');
                        doc.line(157, 95, 157, 270, 'F');
                        doc.line(200, 103, 10, 103, 'F');


                        doc.setFontSize(14);
                        doc.text("Events", 10, 100);
                        doc.text("Type", 60, 100);
                        doc.text("Date", 110, 100);
                        doc.text("Time", 160, 100);

                        DataOffSet = k * 30;

                        for (let i = 0; i < 30 ; i++) {


                            doc.setFontSize(10);
                            Event = `Event ${i + DataOffSet}`;
                            Type = `Immediate Fault${i + DataOffSet}`;
                            DateTable = `27/11/${i + DataOffSet}`;
                            TimeTable = `12:46:${i + DataOffSet}`;
                            XposTable = 110 + (i * 5);
                            doc.text(Event, 10, XposTable);
                            doc.text(Type, 60, XposTable);
                            doc.text(DateTable, 110, XposTable);
                            doc.text(TimeTable, 160, XposTable);

                        }

                    }






                    // Salva o arquivo no browser do cliente
                    doc.save(`Events ${data}`);


                }
            }
            TcHmiProject1.PDFMake = PDFMake;
        })(TcHmiProject1 = Functions.TcHmiProject1 || (Functions.TcHmiProject1 = {}));
    })(Functions = TcHmi.Functions || (TcHmi.Functions = {}));
})(TcHmi);
TcHmi.Functions.registerFunctionEx('PDFMake', 'TcHmi.Functions.TcHmiProject1', TcHmi.Functions.TcHmiProject1.PDFMake);
